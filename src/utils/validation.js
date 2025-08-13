export const validateField = (name, value) => {
  switch (name) {
    case 'nombre':
      return !value.trim() ? 'El nombre es obligatorio' : '';
    
    case 'curp':
      if (!value.trim()) return 'La CURP es obligatoria';
      if (!/^[A-Z]{4}\d{6}[HM][A-Z]{5}\d{2}$/.test(value)) {
        return 'Formato de CURP inválido';
      }
      return '';
    
    case 'fechaNacimiento':
      return !value ? 'La fecha de nacimiento es obligatoria' : '';
    
    case 'telefono':
      if (value && !/^\d{10}$/.test(value)) {
        return 'Ingrese un teléfono válido de 10 dígitos';
      }
      return '';
    
    case 'direccion':
      return !value.trim() ? 'La dirección es obligatoria' : '';
    
    default:
      return '';
  }
};

export const validateForm = (formData) => {
  const errors = {};
  
  Object.keys(formData).forEach(field => {
    const error = validateField(field, formData[field]);
    if (error) errors[field] = error;
  });
  
  return errors;
};