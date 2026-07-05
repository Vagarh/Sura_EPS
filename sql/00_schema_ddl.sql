-- =============================================================================
-- Sistema de Gestión de Información Clínica — EPS Sura
-- DDL: Creación de tablas, restricciones e índices
-- Motor: PostgreSQL 15+ (compatible con SQLite con ajustes menores)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. PATIENTS
--    Datos personales del paciente, información de contacto y aseguradora.
-- -----------------------------------------------------------------------------
CREATE TABLE patients (
    patient_id        CHAR(4)      PRIMARY KEY,
    first_name        VARCHAR(60)  NOT NULL,
    last_name         VARCHAR(60)  NOT NULL,
    gender            CHAR(1)      NOT NULL CHECK (gender IN ('M','F','O')),
    date_of_birth     DATE         NOT NULL,
    contact_number    VARCHAR(20),
    address           VARCHAR(200),
    registration_date DATE         NOT NULL DEFAULT CURRENT_DATE,
    insurance_provider VARCHAR(80),
    insurance_number  VARCHAR(20),
    email             VARCHAR(120) UNIQUE
);

COMMENT ON TABLE  patients                    IS 'Datos personales y de afiliación de pacientes registrados.';
COMMENT ON COLUMN patients.patient_id         IS 'Identificador único del paciente (formato P###).';
COMMENT ON COLUMN patients.gender             IS 'M=Masculino, F=Femenino, O=Otro.';
COMMENT ON COLUMN patients.insurance_number   IS 'Número de póliza o carné de la aseguradora.';

-- -----------------------------------------------------------------------------
-- 2. DOCTORS
--    Información del médico, especialidad y sede.
-- -----------------------------------------------------------------------------
CREATE TABLE doctors (
    doctor_id         CHAR(4)      PRIMARY KEY,
    first_name        VARCHAR(60)  NOT NULL,
    last_name         VARCHAR(60)  NOT NULL,
    specialization    VARCHAR(80)  NOT NULL,
    phone_number      VARCHAR(20),
    years_experience  SMALLINT     CHECK (years_experience >= 0),
    hospital_branch   VARCHAR(100) NOT NULL,
    email             VARCHAR(120) UNIQUE
);

COMMENT ON TABLE  doctors                     IS 'Directorio de médicos adscritos al sistema.';
COMMENT ON COLUMN doctors.doctor_id           IS 'Identificador único del médico (formato D###).';
COMMENT ON COLUMN doctors.hospital_branch     IS 'Sede o clínica donde ejerce principalmente.';

-- -----------------------------------------------------------------------------
-- 3. APPOINTMENTS
--    Registro de citas médicas programadas o realizadas.
-- -----------------------------------------------------------------------------
CREATE TABLE appointments (
    appointment_id    CHAR(4)      PRIMARY KEY,
    patient_id        CHAR(4)      NOT NULL REFERENCES patients(patient_id),
    doctor_id         CHAR(4)      NOT NULL REFERENCES doctors(doctor_id),
    appointment_date  DATE         NOT NULL,
    appointment_time  TIME,
    reason_for_visit  VARCHAR(60)  NOT NULL
                          CHECK (reason_for_visit IN (
                              'Checkup','Consultation','Emergency','Follow-up','Therapy'
                          )),
    status            VARCHAR(20)  NOT NULL
                          CHECK (status IN (
                              'Scheduled','Completed','Cancelled','No-show'
                          ))
);

COMMENT ON TABLE  appointments                IS 'Registro histórico de citas: programadas, completadas, canceladas y no presentadas.';
COMMENT ON COLUMN appointments.reason_for_visit IS 'Motivo principal de la consulta según clasificación interna.';
COMMENT ON COLUMN appointments.status          IS 'Scheduled=programada, Completed=atendida, Cancelled=cancelada por paciente/sistema, No-show=inasistencia sin aviso.';

-- -----------------------------------------------------------------------------
-- 4. TREATMENTS
--    Detalle del tratamiento asociado a cada cita.
-- -----------------------------------------------------------------------------
CREATE TABLE treatments (
    treatment_id      CHAR(4)      PRIMARY KEY,
    appointment_id    CHAR(4)      NOT NULL REFERENCES appointments(appointment_id),
    treatment_type    VARCHAR(60)  NOT NULL
                          CHECK (treatment_type IN (
                              'Chemotherapy','ECG','MRI','Physiotherapy','X-Ray'
                          )),
    description       VARCHAR(200),
    cost              NUMERIC(10,2) NOT NULL CHECK (cost >= 0),
    treatment_date    DATE          NOT NULL
);

COMMENT ON TABLE  treatments                  IS 'Procedimientos o tratamientos realizados por cita médica.';
COMMENT ON COLUMN treatments.cost             IS 'Costo del tratamiento en la moneda local del sistema.';

-- -----------------------------------------------------------------------------
-- Índices para optimización de consultas frecuentes
-- -----------------------------------------------------------------------------
CREATE INDEX idx_appt_patient   ON appointments(patient_id);
CREATE INDEX idx_appt_doctor    ON appointments(doctor_id);
CREATE INDEX idx_appt_date      ON appointments(appointment_date);
CREATE INDEX idx_appt_status    ON appointments(status);
CREATE INDEX idx_treat_appt     ON treatments(appointment_id);
CREATE INDEX idx_treat_date     ON treatments(treatment_date);
CREATE INDEX idx_treat_type     ON treatments(treatment_type);
