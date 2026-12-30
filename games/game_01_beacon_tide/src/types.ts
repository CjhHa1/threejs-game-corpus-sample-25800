import * as THREE from 'three';

/** 世界尺寸（半径，米）——超出边界会被风墙推回 */
export const WORLD_RADIUS = 900;
/** 岛屿（含灯塔）定义：位置、岛半径、名称 */
export interface IslandDef {
  name: string;
  pos: THREE.Vector3;
  radius: number;
}

export const ISLANDS: IslandDef[] = [
  { name: '碎浪屿', pos: new THREE.Vector3(-420, 0, -300), radius: 55 },
  { name: '雾音岛', pos: new THREE.Vector3(380, 0, -460), radius: 62 },
  { name: '雷崖岛', pos: new THREE.Vector3(-160, 0, 480), radius: 58 },
  { name: '归墟岛', pos: new THREE.Vector3(500, 0, 300), radius: 66 },
];

/** 补给桶位置 */
export const BARREL_POSITIONS: THREE.Vector3[] = [
  new THREE.Vector3(-180, 0, -120),
  new THREE.Vector3(120, 0, -320),
  new THREE.Vector3(240, 0, 60),
  new THREE.Vector3(-60, 0, 240),
  new THREE.Vector3(-420, 0, 160),
  new THREE.Vector3(420, 0, -120),
];

/** 礁石位置与半径（碰撞伤害区） */
export const ROCKS: { pos: THREE.Vector3; radius: number }[] = [
  { pos: new THREE.Vector3(-280, 0, -180), radius: 14 },
  { pos: new THREE.Vector3(200, 0, -200), radius: 12 },
  { pos: new THREE.Vector3(60, 0, -60), radius: 10 },
  { pos: new THREE.Vector3(-120, 0, 100), radius: 13 },
  { pos: new THREE.Vector3(320, 0, 180), radius: 15 },
  { pos: new THREE.Vector3(-340, 0, 360), radius: 12 },
  { pos: new THREE.Vector3(140, 0, 420), radius: 11 },
  { pos: new THREE.Vector3(-40, 0, -480), radius: 14 },
];

/** 点灯消耗的灯油 / 初始 / 上限 */
export const OIL_COST_PER_LIGHT = 25;
export const OIL_START = 75;
export const OIL_MAX = 100;
export const BARREL_OIL = 25;
export const BARREL_REPAIR = 15;

export const HULL_MAX = 100;

export type GamePhase = 'title' | 'playing' | 'paused' | 'victory' | 'defeat';

/** 天气阶段（0..3，随点亮灯塔数升级） */
export interface WeatherState {
  stage: number;            // 0..3
  fogDensity: number;       // FogExp2 density
  windSpeed: number;        // m/s
  waveHeight: number;       // m
  rainIntensity: number;    // 0..1
  lightningRate: number;    // strikes per second (ambient)
  visibility: number;       // m
}

export const WEATHER_STAGES: WeatherState[] = [
  { stage: 0, fogDensity: 0.0045, windSpeed: 8, waveHeight: 0.9, rainIntensity: 0.0, lightningRate: 0.0, visibility: 260 },
  { stage: 1, fogDensity: 0.0075, windSpeed: 11, waveHeight: 1.4, rainIntensity: 0.55, lightningRate: 0.05, visibility: 170 },
  { stage: 2, fogDensity: 0.0105, windSpeed: 13, waveHeight: 2.1, rainIntensity: 0.8, lightningRate: 0.18, visibility: 120 },
  { stage: 3, fogDensity: 0.0140, windSpeed: 15, waveHeight: 2.8, rainIntensity: 1.0, lightningRate: 0.4, visibility: 85 },
];

export const STAGE_NAMES = ['起风', '浓雾', '雷暴', '风暴之眼'];

/** 玩家航行状态 */
export interface ShipState {
  pos: THREE.Vector3;
  heading: number;       // rad, 0 = -Z (北)
  speed: number;         // m/s forward
  rudder: number;        // -1..1
  sailAmount: number;    // 0..1
  sailTrim: number;      // -1..1 (帆桁偏角比例)
  optimalTrim: number;   // -1..1 当前舷角下的最优帆位（HUD 标记）
  trimQuality: number;   // 0..1 调帆效率（用于HUD）
  pointFactor: number;   // 0..1 舷角系数（用于HUD）
  hull: number;
  oil: number;
  collisions: number;    // 撞礁次数统计
}

/** 灯塔运行时状态 */
export interface LighthouseState {
  def: IslandDef;
  lit: boolean;
  group: THREE.Group;
  beam?: THREE.Object3D;
  lampLight?: THREE.PointLight;
  lampMesh?: THREE.Mesh;
  optic?: THREE.Object3D;
  lampWindows?: THREE.Mesh[];
}

export interface RunStats {
  timeSec: number;
  collisions: number;
  hullLeft: number;
  oilLeft: number;
  lightsLit: number;
}

/** 海图采样点（航迹） */
export interface TrailPoint { x: number; z: number }
