import * as yup from 'yup';

export const biometricFormSchema = yup.object({
  nombre: yup
    .string()
    .required('El nombre es obligatorio')
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  
  curp: yup
    .string()
    .required('La CURP es obligatoria')
    .matches(
      /^[A-Z]{4}\d{6}[HM][A-Z]{5}\d{2}$/,
      'Formato de CURP inválido. Ejemplo: AAAA000000HBBBBBB00'
    )
    .length(18, 'La CURP debe tener exactamente 18 caracteres'),
  
  fechaNacimiento: yup
    .date()
    .required('La fecha de nacimiento es obligatoria')
    .max(new Date(), 'La fecha no puede ser futura')
    .min(new Date('1900-01-01'), 'Fecha inválida'),
  
  telefono: yup
    .string()
    .nullable()
    .matches(/^\d{10}$/, 'El teléfono debe tener exactamente 10 dígitos')
    .transform((value) => value || null),
  
  direccion: yup
    .string()
    .required('La dirección es obligatoria')
    .min(10, 'La dirección debe tener al menos 10 caracteres')
    .max(500, 'La dirección no puede exceder 500 caracteres')
});

// Esquema para validaciones específicas
export const curpSchema = yup.object({
  curp: yup
    .string()
    .required('La CURP es obligatoria')
    .matches(/^[A-Z]{4}\d{6}[HM][A-Z]{5}\d{2}$/, 'Formato de CURP inválido')
});

export const phoneSchema = yup.object({
  telefono: yup
    .string()
    .matches(/^\d{10}$/, 'El teléfono debe tener 10 dígitos')
});