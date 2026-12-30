import { RaceResult } from '../types';
import { PlayerCar } from '../entities/player';
import { AICar } from '../entities/ai';

export class RaceManager {
  lap = 1;
  totalLaps = 3;
  lapTimes: number[] = [];
  bestLap = Infinity;
  lapStartTime = 0;
  raceTime = 0;
  position = 4;
  lastPosition = 4;
  positionChangedEvent = 0; // +1 gained, -1 lost
  private prevLapBoundary = 0;
  private results: RaceResult | null = null;
  private trackLength = 3350;

  reset(trackLength: number, totalLaps = 3): void {
    this.trackLength = trackLength;
    this.totalLaps = totalLaps;
    this.lap = 1;
    this.lapTimes = [];
    this.bestLap = Infinity;
    this.lapStartTime = 0;
    this.raceTime = 0;
    this.position = 4;
    this.lastPosition = 4;
    this.positionChangedEvent = 0;
    this.prevLapBoundary = 0;
    this.results = null;
  }

  get currentWeatherPhase(): number {
    return Math.min(3, this.lap);
  }

  update(dt: number, player: PlayerCar, ais: AICar[]): { lapCompleted: boolean; finished: boolean; newLap: number; overtook: boolean } {
    this.raceTime += dt;
    this.positionChangedEvent = 0;

    // Position based on unwrapped race progress from common origin (start line s = 0)
    let pos = 1;
    for (const ai of ais) {
      if (ai.s > player.unwrappedS) pos++;
    }
    const prevPos = this.position;
    this.position = pos;
    if (pos !== prevPos) {
      this.lastPosition = prevPos;
      this.positionChangedEvent = pos < prevPos ? 1 : -1;
    }

    // Lap boundaries at k * L (player starts 14m past start line -> lap 1 timer starts at GO)
    const boundaryIndex = Math.floor(player.unwrappedS / this.trackLength);
    let lapCompleted = false;
    let newLap = this.lap;
    if (boundaryIndex > this.prevLapBoundary) {
      this.prevLapBoundary = boundaryIndex;
      const completedLapTime = this.raceTime - this.lapStartTime;
      this.lapStartTime = this.raceTime;
      this.lapTimes.push(completedLapTime);
      this.bestLap = Math.min(this.bestLap, completedLapTime);
      lapCompleted = true;
      this.lap = Math.min(this.totalLaps, boundaryIndex + 1);
      newLap = this.lap;
    }

    // AI finish timestamps
    for (const ai of ais) {
      if (!ai.finished && ai.s >= this.totalLaps * this.trackLength) {
        ai.finished = true;
        ai.finishTime = this.raceTime;
      }
    }

    let finished = false;
    if (player.unwrappedS >= this.totalLaps * this.trackLength) {
      finished = true;
      const aheadCount = ais.filter((ai) => ai.finished || ai.s > player.unwrappedS).length;
      const position = 1 + aheadCount;
      if (this.lapTimes.length < this.totalLaps) {
        this.lapTimes.push(this.raceTime - this.lapStartTime);
      }
      this.bestLap = Math.min(this.bestLap, ...this.lapTimes);
      this.results = {
        position,
        totalTime: this.raceTime,
        bestLap: this.bestLap,
        lapTimes: [...this.lapTimes],
        driftScore: player.driftScore,
        bestCombo: player.bestCombo,
        nitroTime: player.nitroTimeTotal,
        topSpeedKmh: player.topSpeedKmh,
      };
    }

    return { lapCompleted, finished, newLap, overtook: this.positionChangedEvent > 0 };
  }

  getResults(): RaceResult | null {
    return this.results;
  }

  racerProgress(player: PlayerCar, ais: AICar[]): { name: string; color: string; progress: number; isPlayer: boolean; lap: number }[] {
    const items = [
      { name: '你 · 02号车', color: '#3ff2ff', progress: player.unwrappedS, isPlayer: true },
      ...ais.map((ai) => ({ name: ai.personality.name, color: ai.personality.color, progress: ai.s, isPlayer: false })),
    ];
    items.sort((a, b) => b.progress - a.progress);
    return items.map((it) => ({ ...it, lap: Math.min(3, Math.floor(it.progress / this.trackLength) + 1) }));
  }
}
