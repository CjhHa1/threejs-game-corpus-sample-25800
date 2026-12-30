import * as THREE from 'three';

export type GameMode = 'title' | 'countdown' | 'racing' | 'paused' | 'finished';

export type CameraMode = 'chaseNear' | 'chaseFar' | 'hood';

export interface InputState {
  throttle: number;   // 0..1
  brake: number;      // 0..1
  steer: number;      // -1 (right) .. +1 (left)
  handbrake: boolean;
  nitro: boolean;
}

export interface TrackSample {
  pos: THREE.Vector3;      // centerline point
  tangent: THREE.Vector3;  // normalized 3D tangent
  forwardXZ: THREE.Vector2; // normalized XZ forward
  rightXZ: THREE.Vector2;   // normalized XZ right = (-fz, fx)? computed consistently
  yaw: number;              // car yaw so forward = (-sin(yaw), -cos(yaw))
  curvature: number;        // signed curvature (1/m), positive = left turn
  s: number;                // arc length 0..length
  u: number;                // 0..1
}

export interface TrackQueryResult {
  index: number;
  s: number;              // arc length of closest sample
  frac: number;           // fractional interpolation between samples
  lateral: number;        // signed lateral offset along right vector
  posY: number;           // interpolated road surface Y at centerline
  tangentX: number;
  tangentZ: number;
  curvature: number;
}

export interface RaceCarInfo {
  name: string;
  color: number;
  accent: number;
  totalS: number;      // unwrapped distance from start line (start line at 0)
  speedKmh: number;
  finished: boolean;
  finishTime: number;
  progressLap: number; // 1..3
}

export interface RaceResult {
  position: number;
  totalTime: number;
  bestLap: number;
  lapTimes: number[];
  driftScore: number;
  bestCombo: number;
  nitroTime: number;
  topSpeedKmh: number;
  reason?: string;
}

export interface WeatherSnapshot {
  phase: number;        // 1, 2, 3
  fogDensity: number;
  rainIntensity: number; // 0..1
  wetness: number;       // 0..1
  windSlant: number;     // horizontal wind speed m/s for rain slant
  lightning: number;     // 0..1 flash
  label: string;
  sublabel: string;
}

export interface DriftTelemetry {
  active: boolean;
  inGrace: boolean;
  graceRatio: number;
  points: number;       // current unbanked points (already multiplied)
  basePoints: number;
  multiplier: number;
  comboProgress: number; // 0..1 toward next multiplier
  slipAngleDeg: number;
  lastBankedPoints: number;
  lastBankedNitro: number;
  lastBankTimer: number; // seconds since last bank (>0 counts down)
  brokenTimer: number;   // >0 if just broke a combo
  lastBrokenPoints: number; // points lost in last break
  bankedPopupId: number;
}

export interface HudTelemetry {
  mode: GameMode;
  speedKmh: number;
  rpm: number;        // 0..1
  gear: number;
  nitro: number;      // 0..100
  nitroActive: boolean;
  drifting: boolean;
  handbrake: boolean;
  drift: DriftTelemetry;
  score: number;
  lap: number;
  totalLaps: number;
  position: number;
  totalRacers: number;
  lapTime: number;
  bestLap: number;
  totalTime: number;
  weather: WeatherSnapshot;
  wrongWay: boolean;
  countdownValue: number; // 3,2,1 or 0 for GO
  standings: { name: string; color: string; progress: number; isPlayer: boolean; lap: number }[];
  playerLatNorm: number; // -1..1 on road
  playerHeadingRel: number;
  minimapCars: { x: number; z: number; color: string; isPlayer: boolean; heading: number }[];
  cameraModeLabel: string;
  muted: boolean;
}

export const GAME_CONFIG = {
  totalLaps: 3,
  trackHalfWidth: 11.0,
  carHalfWidth: 1.05,
  maxSpeedKmh: 214,
  nitroMaxSpeedKmh: 282,
  gravity: 9.81,
} as const;

export const WEATHER_PHASES = {
  1: {
    fogDensity: 0.0019,
    rainIntensity: 0,
    wetness: 0,
    windSlant: 0,
    label: '晴夜 · 湾岸霓虹',
    sublabel: '干燥路面 · 抓地良好',
  },
  2: {
    fogDensity: 0.0078,
    rainIntensity: 0.12,
    wetness: 0.48,
    windSlant: 6.5,
    label: '起雾 · 海雾侵袭',
    sublabel: '能见度降低 · 路面返潮微滑',
  },
  3: {
    fogDensity: 0.0108,
    rainIntensity: 1.0,
    wetness: 1.0,
    windSlant: 18.0,
    label: '暴雨 · 斜雨湿滑',
    sublabel: '强风斜雨 · 湿滑路面抓地力骤降',
  },
} as const;
