# Prueba Técnica — EPS Sura
### Rol: Analista de Datos y Analítica · Coordinación de Gestión de Información

Entregables de la prueba técnica. El repositorio está organizado en tres partes:

---

## Estructura

```
├── sql/                  Scripts SQL
│   ├── 00_schema_ddl.sql     Creación de tablas, restricciones e índices
│   ├── 01_seed_data.sql      Datos de la base (INSERTs)
│   └── 02_queries.sql        Las 5 consultas solicitadas
│
├── notebook/
│   └── analisis_clinico.ipynb  Análisis exploratorio + consultas + propuestas
│
└── dashboard/            Aplicación Next.js (desplegable en Vercel)
```

---

## Parte 1 — SQL

Los scripts están en la carpeta `sql/`. El motor objetivo es **PostgreSQL**; las consultas del notebook usan **SQLite** (sin dependencias externas).

Para ejecutar localmente en PostgreSQL:

```bash
psql -U <usuario> -d <base> -f sql/00_schema_ddl.sql
psql -U <usuario> -d <base> -f sql/01_seed_data.sql
psql -U <usuario> -d <base> -f sql/02_queries.sql
```

### Consultas desarrolladas

| # | Pregunta |
|---|---|
| 1 | Modelo entidad-relación (descripción + DDL) |
| 2 | Top 3 pacientes con mayor porcentaje de cancelación |
| 3 | Pacientes con más de un tipo distinto de tratamiento |
| 4 | Razones de visita con costo mensual promedio H2 > H1 en 2023 |
| 5 | Pacientes con dos citas consecutivas con el mismo médico |

---

## Parte 1 — Notebook

El archivo `notebook/analisis_clinico.ipynb` corre con Python 3 estándar.

```bash
pip install pandas matplotlib seaborn openpyxl
jupyter notebook notebook/analisis_clinico.ipynb
```

Contiene:
- Carga de datos desde el Excel original
- Ejecución de las 5 consultas SQL sobre SQLite en memoria
- Visualizaciones de apoyo
- Propuestas de análisis (sección final del notebook)

---

## Parte 1 — Dashboard

**Demo en vivo:** [https://dashboard-xi-nine-20.vercel.app](https://dashboard-xi-nine-20.vercel.app)

Aplicación en **Next.js 14** con datos estáticos (no requiere base de datos externa). Lista para desplegar en Vercel.

```bash
cd dashboard
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run build      # build de producción
```

Para desplegar en Vercel:

```bash
npm i -g vercel
vercel --cwd dashboard
```

### Visualizaciones incluidas

- KPIs: total citas, tasa de cancelación, tasa de no-show, costo total
- Distribución de citas por estado (donut)
- Tendencia mensual de citas (línea con promedio de referencia)
- Citas por motivo de visita (barras horizontales)
- Costo promedio por tipo de tratamiento (barras)
- Tabla de top 3 pacientes con mayor % de cancelación
- Distribución por sede y especialidad

---

## Supuestos documentados

- El campo `gender` en algunos registros no coincide con el nombre del paciente (e.g. David Williams, gender=F). Se asume que el dato registrado es el del sistema y se conserva sin modificación.
- `appointment_time` en el Excel viene como fracción decimal del día (formato interno de Excel); se convierte a `HH:MM:SS` en los INSERTs.
- La relación `treatments → appointments` es la unidad mínima de costo: un tratamiento sólo existe si hay una cita que lo justifique. No se registran costos directamente en `appointments`.
- Para la consulta 2 (% cancelación), se excluyen pacientes con una sola cita porque el indicador no es representativo con n=1.
- Para la consulta 4 (H1 vs H2), el "costo mensual promedio" se calcula como `SUM(cost) / número de meses distintos con actividad` en cada semestre, no como promedio simple de todos los registros.

---

## Tecnologías

- **SQL**: PostgreSQL 15 / SQLite 3.38+
- **Python**: 3.10+, pandas, matplotlib, seaborn, sqlite3
- **Dashboard**: Next.js 14, TypeScript, Tailwind CSS, Recharts
