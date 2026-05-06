export enum RaceMode {
  NORMAL = 'normal',
  LIGHT_MCQUEEN = 'light',
  DARK_MCQUEEN = 'dark',
}

export enum AppTabs {
  HUD = 'hud',
  PADDOCK = 'paddock',
  STATS = 'stats',
  RACE = 'race',
}

export interface LapData {
  lap: number;
  time: string;
  speed: number;
  position: number;
}

export interface NarrativeSection {
  id: string;
  title: string;
  description: string;
  image: string;
  metric: string;
  metricValue: string;
  metricIcon: string;
}
