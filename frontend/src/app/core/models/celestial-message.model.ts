export type CelestialType = 'planet' | 'moon' | 'comet' | 'meteor' | 'satellite';

export interface CelestialMessage {
  id: string;
  authorName: string;
  message: string;
  celestialType: CelestialType;
  orbitGroup: string;
  createdAt: string;
}
