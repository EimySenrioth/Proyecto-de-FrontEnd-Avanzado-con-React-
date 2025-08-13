export const GOVERNMENT_CONFIG = {
  name: 'Gobierno de México',
  system: 'Sistema de Registro Biométrico',
  colors: {
    primary: 'from-pink-600 to-purple-600',
    secondary: 'from-pink-50 to-purple-50',
    accent: 'text-pink-600'
  }
};

export const FORM_FIELDS = {
  nombre: {
    label: 'Nombre Completo',
    placeholder: 'Ingrese su nombre completo',
    required: true
  },
  curp: {
    label: 'CURP',
    placeholder: 'AAAA000000HBBBBBB00',
    required: true,
    maxLength: 18
  },
  fechaNacimiento: {
    label: 'Fecha de Nacimiento',
    type: 'date',
    required: true
  },
  telefono: {
    label: 'Teléfono',
    placeholder: '5512345678',
    maxLength: 10
  },
  direccion: {
    label: 'Dirección Completa',
    placeholder: 'Calle, número, colonia, municipio, estado, código postal',
    required: true
  }
};

export const FINGERPRINT_TYPES = {
  rightThumb: 'Pulgar Derecho',
  rightIndex: 'Índice Derecho',
  leftThumb: 'Pulgar Izquierdo',
  leftIndex: 'Índice Izquierdo'
};