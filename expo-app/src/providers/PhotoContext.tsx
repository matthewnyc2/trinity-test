import React, { createContext, useContext, useState } from 'react';
import { ScanResponse } from '../types/api';

export interface PhotoItem {
  id: string;
  base64: string;
  uri?: string;
}

interface PhotoContextType {
  photos: PhotoItem[];
  setPhotos: (photos: PhotoItem[]) => void;
  addPhotos: (photos: PhotoItem[]) => void;
  clearPhotos: () => void;
  scanResult: ScanResponse | null;
  setScanResult: (result: ScanResponse | null) => void;
}

const PhotoContext = createContext<PhotoContextType | undefined>(undefined);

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

export function usePhotos() {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error('usePhotos must be used within PhotoProvider');
  }
  return context;
}
