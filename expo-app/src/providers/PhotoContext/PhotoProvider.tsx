import React, { useState } from 'react';
import { ScanResponse } from '../../types/api';
import { PhotoContext } from './PhotoContext';
import { PhotoItem } from './types';

export function PhotoProvider({ children }: { children: React.ReactNode }) {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [scanResult, setScanResult] = useState<ScanResponse | null>(null);

  const addPhotos = (newPhotos: PhotoItem[]) => {
    setPhotos(prev => [...prev, ...newPhotos]);
  };

  const clearPhotos = () => {
    setPhotos([]);
  };

  return (
    <PhotoContext.Provider
      value={{
        photos,
        setPhotos,
        addPhotos,
        clearPhotos,
        scanResult,
        setScanResult
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
}
