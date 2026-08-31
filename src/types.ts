export interface CameraInfo {
  camera: string;
  lens: string;
  iso: string;
  aperture: string;
  shutter: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface JourneyEntry {
  id: string;
  title: string;
  location: string;
  country: string;
  date: string;
  imageUrl: string;
  aspectRatio?: 'tall' | 'square' | 'wide' | 'auto';
  caption: string;
  story: string;
  tags: string[];
  coordinates: Coordinates;
  cameraInfo?: CameraInfo;
  isFavorite: boolean;
  category: 'All' | 'City' | 'Nature' | 'Culture' | 'Coast' | 'Architecture';
  likesCount: number;
  featured?: boolean;
}

export type TabType = 'gallery' | 'add' | 'map' | 'profile';
