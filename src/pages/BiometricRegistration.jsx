import React from 'react';
import { Fingerprint, Save, FileText } from 'lucide-react';
import { useFormValidation } from '../hooks/useFormValidation';
import { useBiometricCapture } from '../hooks/useBiometricCapture';
import { biometricFormSchema } from '../schemas/validationSchemas';
import PersonalDataForm from '../components/forms/PersonalDataForm';
import BiometricSection from '../components/biometric/BiometricSection';
import Button from '../components/common/Button';
import Container from '../components/layout/Container';

const defaultValues = {
  nombre: '',
  curp: '',
  fechaNacimiento: '',
  telefono: '',
  direccion: ''
};

const BiometricRegistration = () => {
  const {
    register,
    handleSubmit,
    errors,
    reset,
    isValid,
    watch
  } = useFormValidation(biometricFormSchema, defaultValues);

  const {
    fingerprints,
    photo,
    captureFingerprint,
    capturePhoto,
    resetBiometric
  } = useBiometricCapture();

  // Watch para mostrar datos en tiempo real (opcional)
  const watchedFields = watch();

  const onSubmit = (data) => {
    console.log('✅ Formulario válido:', data);
    console.log('🔒 Huellas capturadas:', fingerprints);
    console.log('📸 Fotografía:', photo);
    
    // Aquí iría la lógica para enviar al servidor
    alert(`¡Registro exitoso!
    
Datos personales: ✓
Huellas capturadas: ${Object.values(fingerprints).filter(Boolean).length}/4
Fotografía: ${photo ? '✓' : '✗'}
    
El sistema ha registrado su identidad biométrica correctamente.`);
  };

  const onError = (errors) => {
    console.log('❌ Errores de validación:', errors);
    
    const errorCount = Object.keys(errors).length;
    alert(`⚠️ Por favor corrija ${errorCount} error${errorCount > 1 ? 'es' : ''} en el formulario:

${Object.entries(errors).map(([field, error]) => `• ${error.message}`).join('\n')}`);
  };

  const handleReset = () => {
    reset();
    resetBiometric();
  };

  // Verificar si hay datos biométricos capturados
  const biometricCount = Object.values(fingerprints).filter(Boolean).length;
  const biometricComplete = biometricCount === 4 && photo;

  return (
    <Container className="py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          {/* Header del formulario */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Fingerprint className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Registro de Identidad Biométrica
            </h2>
            <p className="text-gray-600">
              Complete todos los campos y capture sus datos biométricos
            </p>
            
            {/* Indicador de progreso */}
            <div className="mt-4 flex justify-center space-x-4 text-sm">
              <span className={`px-3 py-1 rounded-full ${isValid ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                📝 Formulario {isValid ? '✓' : '○'}
              </span>
              <span className={`px-3 py-1 rounded-full ${biometricComplete ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                🔒 Biométricos {biometricComplete ? '✓' : `${biometricCount + (photo ? 1 : 0)}/5`}
              </span>
            </div>
          </div>

          {/* Formulario con React Hook Form */}
          <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-8">
            <PersonalDataForm
              register={register}
              errors={errors}
            />

            <BiometricSection
              fingerprints={fingerprints}
              photo={photo}
              onFingerprintCapture={captureFingerprint}
              onPhotoCapture={capturePhoto}
            />

            {/* Botones de acción */}
            <div className="flex justify-center space-x-4 pt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={handleReset}
                icon={FileText}
              >
                Limpiar Formulario
              </Button>
              
              <Button
                type="submit"
                variant="primary"
                icon={Save}
                disabled={!isValid}
                className={!isValid ? 'opacity-50 cursor-not-allowed' : ''}
              >
                Registrar Datos Biométricos
              </Button>
            </div>
          </form>

          {/* Debug info (solo en desarrollo) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-700 mb-2">🔧 Debug Info:</h4>
              <div className="text-xs text-gray-600 space-y-1">
                <p>Form Valid: {isValid ? '✅' : '❌'}</p>
                <p>Errors: {Object.keys(errors).length}</p>
                <p>Watched: {JSON.stringify(watchedFields, null, 2)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default BiometricRegistration;