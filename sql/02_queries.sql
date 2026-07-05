-- =============================================================================
-- Consultas SQL — Prueba Técnica EPS Sura
-- =============================================================================
-- Notas:
--   · Sintaxis PostgreSQL; funciona en SQLite con ajustes menores indicados.
--   · Alias en español para mayor legibilidad en los resultados.
--   · Los índices definidos en 00_schema_ddl.sql son aprovechados por todas
--     las consultas que filtran por patient_id, doctor_id, status o fecha.
-- =============================================================================


-- =============================================================================
-- CONSULTA 1: Modelo entidad-relación
-- =============================================================================
-- El modelo se describe textualmente y se ilustra con las claves de cada tabla.
-- Ver archivo 00_schema_ddl.sql para la definición completa.
--
-- Entidades y relaciones:
--
--  patients (patient_id PK)
--      └──< appointments (appointment_id PK, patient_id FK) >──┐
--                                                               │
--  doctors  (doctor_id  PK) >──────────────────────────────────┘
--
--  appointments (appointment_id PK)
--      └──< treatments (treatment_id PK, appointment_id FK)
--
-- Cardinalidades:
--   · Un paciente puede tener MUCHAS citas (1:N patients → appointments)
--   · Un médico puede atender MUCHAS citas (1:N doctors → appointments)
--   · Una cita puede generar MUCHOS tratamientos (1:N appointments → treatments)
--
-- Supuesto documentado: la relación treatment es con appointments y no
-- directamente con patients/doctors, lo que implica que un tratamiento sólo
-- existe si hay una cita previa que lo justifique.
-- =============================================================================


-- =============================================================================
-- CONSULTA 2: Top 3 pacientes con mayor porcentaje de cancelación
-- =============================================================================
-- Definición: % cancelación = citas con status 'Cancelled' / total de citas
-- del paciente × 100.
-- Sólo se consideran pacientes con al menos 2 citas para que el indicador
-- sea estadísticamente representativo.
-- =============================================================================

SELECT
    p.patient_id,
    p.first_name || ' ' || p.last_name  AS nombre_completo,
    COUNT(*)                             AS total_citas,
    SUM(CASE WHEN a.status = 'Cancelled' THEN 1 ELSE 0 END)
                                         AS citas_canceladas,
    ROUND(
        100.0 * SUM(CASE WHEN a.status = 'Cancelled' THEN 1 ELSE 0 END)
              / COUNT(*),
        2
    )                                    AS pct_cancelacion
FROM appointments a
JOIN patients p ON p.patient_id = a.patient_id
GROUP BY p.patient_id, p.first_name, p.last_name
HAVING COUNT(*) >= 2                     -- mínimo 2 citas para incluir
ORDER BY pct_cancelacion DESC
LIMIT 3;


-- =============================================================================
-- CONSULTA 3: Pacientes con más de un tipo distinto de tratamiento
-- =============================================================================
-- Se une appointments con treatments a través del appointment_id.
-- Se cuenta la cantidad de treatment_type distintos por paciente.
-- =============================================================================

SELECT
    p.patient_id,
    p.first_name || ' ' || p.last_name  AS nombre_completo,
    COUNT(DISTINCT t.treatment_type)     AS tipos_tratamiento_distintos
FROM patients p
JOIN appointments a  ON a.patient_id    = p.patient_id
JOIN treatments  t  ON t.appointment_id = a.appointment_id
GROUP BY p.patient_id, p.first_name, p.last_name
HAVING COUNT(DISTINCT t.treatment_type) > 1
ORDER BY tipos_tratamiento_distintos DESC, nombre_completo;


-- =============================================================================
-- CONSULTA 4: Razones de visita cuyo costo mensual promedio
--             en el 2do semestre de 2023 fue mayor que en el 1er semestre
-- =============================================================================
-- Se agrupan los costos por razón de visita y semestre.
-- Semestre 1: enero–junio (meses 1-6)
-- Semestre 2: julio–diciembre (meses 7-12)
-- El costo mensual promedio por semestre = SUM(cost) / número de meses
-- con actividad en ese semestre.
-- =============================================================================

WITH costos_semestre AS (
    SELECT
        a.reason_for_visit,
        CASE
            WHEN EXTRACT(MONTH FROM t.treatment_date) <= 6 THEN 'H1'
            ELSE 'H2'
        END                                         AS semestre,
        -- promedio mensual: total dividido entre los meses distintos con datos
        SUM(t.cost)  / COUNT(DISTINCT
            EXTRACT(MONTH FROM t.treatment_date))   AS costo_mensual_promedio
    FROM appointments a
    JOIN treatments t ON t.appointment_id = a.appointment_id
    WHERE EXTRACT(YEAR FROM t.treatment_date) = 2023
    GROUP BY a.reason_for_visit,
             CASE WHEN EXTRACT(MONTH FROM t.treatment_date) <= 6 THEN 'H1' ELSE 'H2' END
)
SELECT
    h1.reason_for_visit                             AS razon_visita,
    ROUND(h1.costo_mensual_promedio::NUMERIC, 2)    AS promedio_mensual_H1,
    ROUND(h2.costo_mensual_promedio::NUMERIC, 2)    AS promedio_mensual_H2,
    ROUND(
        (h2.costo_mensual_promedio - h1.costo_mensual_promedio)
        / h1.costo_mensual_promedio * 100,
        2
    )                                               AS variacion_pct
FROM costos_semestre h1
JOIN costos_semestre h2
     ON h2.reason_for_visit = h1.reason_for_visit
    AND h2.semestre = 'H2'
WHERE h1.semestre = 'H1'
  AND h2.costo_mensual_promedio > h1.costo_mensual_promedio
ORDER BY variacion_pct DESC;

-- Nota SQLite: reemplazar EXTRACT(MONTH FROM ...) por strftime('%m', ...) :: INTEGER
-- y EXTRACT(YEAR FROM ...) por strftime('%Y', ...) :: INTEGER


-- =============================================================================
-- CONSULTA 5: Pacientes con dos citas consecutivas con el mismo médico
-- =============================================================================
-- "Consecutivas" = las dos citas están seguidas en el orden cronológico
-- de ese paciente, sin ninguna otra cita del paciente entre ambas fechas
-- (no necesariamente días seguidos en el calendario).
-- Se usa LAG para comparar cada cita con la anterior del mismo paciente.
-- =============================================================================

WITH citas_ordenadas AS (
    SELECT
        a.appointment_id,
        a.patient_id,
        a.doctor_id,
        a.appointment_date,
        LAG(a.doctor_id)         OVER (PARTITION BY a.patient_id
                                       ORDER BY a.appointment_date)  AS doctor_anterior,
        LAG(a.appointment_date)  OVER (PARTITION BY a.patient_id
                                       ORDER BY a.appointment_date)  AS fecha_anterior
    FROM appointments a
)
SELECT DISTINCT
    p.first_name || ' ' || p.last_name   AS nombre_paciente,
    d.first_name || ' ' || d.last_name   AS nombre_medico,
    co.fecha_anterior                    AS fecha_cita_1,
    co.appointment_date                  AS fecha_cita_2
FROM citas_ordenadas co
JOIN patients p ON p.patient_id = co.patient_id
JOIN doctors  d ON d.doctor_id  = co.doctor_id
WHERE co.doctor_id = co.doctor_anterior
ORDER BY nombre_paciente, fecha_cita_1;

-- Nota SQLite: LAG() está disponible desde SQLite 3.25.0 (2018). Sin cambios.
