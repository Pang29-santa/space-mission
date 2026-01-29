export interface PlanetStats {
  temp: string;
  diameter: string;
  moons: number;
  dayLength: string;
}

export interface PlanetData {
  id: string;
  name: string;
  type: 'Star' | 'Planet' | 'Moon';
  parentId?: string;
  color: string;
  sizeRelative: number; // 1 = Earth
  orbitPeriod: number; // seconds for one orbit in animation
  distanceAU: number;
  description: string;
  stats: PlanetStats;
  funFacts: string[];
}
