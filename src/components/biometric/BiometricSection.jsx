import { Fingerprint, Camera } from 'lucide-react';
import FingerprintCapture from './FingerprintCapture';
import PhotoCapture from './PhotoCapture';

const BiometricSection = ({ 
  fingerprints, 
  photo, 
  onFingerprintCapture, 
  onPhotoCapture 
}) => {
  return (
    <>
      {/* Captura de Huellas */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <Fingerprint className="w-5 h-5 mr-2 text-purple-600" />
          Captura de Huellas Dactilares
        </h3>
        <FingerprintCapture 
          fingerprints={fingerprints}
          onCapture={onFingerprintCapture}
        />
      </div>

      {/* Captura de Fotografía */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <Camera className="w-5 h-5 mr-2 text-pink-600" />
          Fotografía Oficial
        </h3>
        <PhotoCapture 
          photo={photo}
          onCapture={onPhotoCapture}
        />
      </div>
    </>
  );
};

export default BiometricSection;