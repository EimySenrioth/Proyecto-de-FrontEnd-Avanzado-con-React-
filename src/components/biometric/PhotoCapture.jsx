import { Camera } from 'lucide-react';
import Button from '../common/Button';

const PhotoCapture = ({ photo, onCapture }) => {
  return (
    <div className="flex items-center justify-center">
      <div className="text-center">
        <div className="w-48 h-56 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-4 bg-gray-50">
          {photo ? (
            <div className="text-green-600">
              <Camera className="w-16 h-16 mx-auto mb-2" />
              <p className="text-sm">Fotografía Capturada</p>
            </div>
          ) : (
            <div className="text-gray-400">
              <Camera className="w-16 h-16 mx-auto mb-2" />
              <p className="text-sm">Sin fotografía</p>
            </div>
          )}
        </div>
        
        <Button
          variant="primary"
          onClick={onCapture}
          icon={Camera}
        >
          {photo ? 'Recapturar Foto' : 'Capturar Fotografía'}
        </Button>
      </div>
    </div>
  );
};

export default PhotoCapture;