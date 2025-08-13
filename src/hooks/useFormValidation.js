import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

export const useFormValidation = (schema, defaultValues = {}) => {
  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues,
    mode: 'onChange' // Validación en tiempo real
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
    watch,
    setValue,
    getValues,
    trigger
  } = methods;

  // Función personalizada para manejar el reset
  const resetForm = () => {
    reset(defaultValues);
  };

  // Función para validar campos específicos
  const validateField = async (fieldName) => {
    return await trigger(fieldName);
  };

  // Función para obtener todos los errores
  const getAllErrors = () => {
    return Object.keys(errors).reduce((acc, key) => {
      acc[key] = errors[key]?.message;
      return acc;
    }, {});
  };

  return {
    register,
    handleSubmit,
    errors,
    isValid,
    isDirty,
    reset: resetForm,
    watch,
    setValue,
    getValues,
    validateField,
    getAllErrors,
    methods // Retorna todos los métodos por si se necesitan
  };
};