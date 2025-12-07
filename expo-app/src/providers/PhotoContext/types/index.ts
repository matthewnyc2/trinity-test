import { ScanResponse } from '../../../types/api';

export interface PhotoItem {
  id: string;
  base64: string;
  uri?: string;
}

export interface PhotoContextType {
  photos: PhotoItem[];
  setPhotos: (photos: PhotoItem[]) => void;
  addPhotos: (photos: PhotoItem[]) => void;
  clearPhotos: () => void;
  scanResult: ScanResponse | null;
  setScanResult: (result: ScanResponse | null) => void;
}
