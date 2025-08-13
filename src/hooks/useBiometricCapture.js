import { useState } from 'react';

export const useBiometricCapture = () => {
  const [fingerprints, setFingerprints] = useState({
    rightThumb: null,
    leftThumb: null,
    rightIndex: null,
    leftIndex: null
  });
  
  const [photo, setPhoto] = useState(null);

  const captureFingerprint = (finger) => {
    setFingerprints(prev => ({
      ...prev,
      [finger]: `huella_${finger}_${Date.now()}.dat`
    }));
  };

  const capturePhoto = () => {
    setPhoto(`foto_${Date.now()}.jpg`);
  };

  const resetBiometric = () => {
    setFingerprints({
      rightThumb: null,
      leftThumb: null,
      rightIndex: null,
      leftIndex: null
    });
    setPhoto(null);
  };

  return {
    fingerprints,
    photo,
    captureFingerprint,
    capturePhoto,
    resetBiometric
  };
};