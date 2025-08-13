import Button from '../common/Button';
import { FINGERPRINT_TYPES } from '../../utils/constants';

const FingerprintCapture = ({ fingerprints, onCapture }) => {
  const renderFingerprintButton = (fingerKey, label, colorClass) => (
    <div className={`flex items-center justify-between p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-${colorClass}-400 transition-colors`}>
      <span className="text-gray-700">{label}</span>
      <Button
        variant={fingerprints[fingerKey] ? 'success' : 'capture'}
        size="sm"
        onClick={() => onCapture(fingerKey)}
      >
        {fingerprints[fingerKey] ? 'Capturado ✓' : 'Capturar'}
      </Button>
    </div>
  );

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="font-medium text-gray-700 text-center">Mano Derecha</h4>
        <div className="space-y-3">
          {renderFingerprintButton('rightThumb', FINGERPRINT_TYPES.rightThumb, 'pink')}
          {renderFingerprintButton('rightIndex', FINGERPRINT_TYPES.rightIndex, 'pink')}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium text-gray-700 text-center">Mano Izquierda</h4>
        <div className="space-y-3">
          {renderFingerprintButton('leftThumb', FINGERPRINT_TYPES.leftThumb, 'purple')}
          {renderFingerprintButton('leftIndex', FINGERPRINT_TYPES.leftIndex, 'purple')}
        </div>
      </div>
    </div>
  );
};

export default FingerprintCapture;