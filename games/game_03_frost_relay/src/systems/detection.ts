import { AABB, AlertLevel, DETECT } from '../types';
import { Drone, losBlocked } from '../entities/drone';
import { Searchlight } from '../entities/searchlight';
import { Player } from '../entities/player';

// ---------------------------------------------------------------------------
// Detection: aggregates exposure from every active drone + searchlight into a
// single 0..100 meter, and owns the global alert level (calm/suspicious/hunt).
// ---------------------------------------------------------------------------

export interface DetectionEvents {
  onSuspicious: () => void;
  onHuntStart: () => void;
  onHuntEnd: () => void;
  onCaptured: () => void;
}

export class DetectionSystem {
  meter = 0;                        // 0..100
  level: AlertLevel = 'calm';
  private huntLosTimer = 0;
  private events: DetectionEvents;
  /** True while any detector currently has eyes on the player (for hunt refresh). */
  anyLOS = false;

  constructor(events: DetectionEvents) {
    this.events = events;
  }

  reset() {
    this.meter = 0;
    this.level = 'calm';
    this.huntLosTimer = 0;
    this.anyLOS = false;
  }

  update(
    dt: number,
    player: Player,
    drones: Drone[],
    searchlights: Searchlight[],
    colliders: AABB[],
    droneSpeedMul: number,
  ) {
    const eye = player.pos.clone();
    eye.y += player.eyeHeight;

    let rate = 0;
    let losNow = false;

    for (const d of drones) {
      if (!d.group.visible || d.state === 'disabled') continue;
      const vis = d.visibilityOf(eye);
      if (vis > 0 && !losBlocked(d.group.position.x, d.group.position.z, player.pos.x, player.pos.z, colliders)) {
        rate += vis * 34;
        losNow = true;
        d.lastKnown.copy(player.pos);
      }
      // brushing past a drone is instantly suspicious
      const flat = Math.hypot(d.group.position.x - player.pos.x, d.group.position.z - player.pos.z);
      if (flat < 4 && d.group.position.y < player.pos.y + 7) {
        rate += 55;
        losNow = true;
      }
      // capture only while the network is actually hunting the player —
      // guard-loitering drones (extraction phase) can still be slipped past
      if (d.state === 'hunt' && this.level === 'hunt' && flat < DETECT.captureRange) {
        this.events.onCaptured();
      }
    }

    for (const sl of searchlights) {
      if (!sl.active) continue;
      const vis = sl.visibilityOf(eye);
      if (vis > 0 && !losBlocked(sl.spec.x, sl.spec.z, player.pos.x, player.pos.z, colliders)) {
        rate += vis * 46;
        losNow = true;
      }
    }

    // stance / speed multipliers
    const stanceMul = player.stance === 'crouch' ? 0.45 : 1;
    const speedMul = player.sprinting ? 1.6 : 1;

    this.anyLOS = losNow;

    if (rate > 0) {
      this.meter = Math.min(DETECT.max, this.meter + rate * stanceMul * speedMul * dt);
    } else {
      this.meter = Math.max(0, this.meter - (this.level === 'hunt' ? DETECT.decayPerSecHunt : DETECT.decayPerSec) * dt);
    }

    // --- alert level transitions ---------------------------------------------
    if (this.level !== 'hunt') {
      if (this.meter >= DETECT.max) {
        this.level = 'hunt';
        this.huntLosTimer = 0;
        for (const d of drones) {
          if (!d.group.visible || d.state === 'disabled') continue;
          d.state = 'hunt';
          d.lastKnown.copy(player.pos);
        }
        this.events.onHuntStart();
      } else if (this.meter >= DETECT.suspiciousAt && this.level === 'calm') {
        this.level = 'suspicious';
        // nearest drone comes to look
        let best: Drone | null = null;
        let bd = Infinity;
        for (const d of drones) {
          if (!d.group.visible || d.state === 'disabled') continue;
          const dist = d.group.position.distanceTo(player.pos);
          if (dist < bd) { bd = dist; best = d; }
        }
        best?.investigate(player.pos, 4.5);
        this.events.onSuspicious();
      } else if (this.meter < DETECT.suspiciousAt * 0.6 && this.level === 'suspicious') {
        this.level = 'calm';
      }
    } else {
      // hunting: escape by breaking line of sight
      if (losNow) {
        this.huntLosTimer = 0;
        for (const d of drones) {
          if (d.state === 'hunt') d.lastKnown.copy(player.pos);
        }
      } else {
        this.huntLosTimer += dt;
        if (this.huntLosTimer >= DETECT.huntLoseSightTime) {
          this.level = 'suspicious';
          this.meter = DETECT.suspiciousAt * 0.8;
          for (const d of drones) {
            if (d.state === 'hunt') d.investigate(player.pos, 5);
          }
          this.events.onHuntEnd();
        }
      }
    }

    // drive drone visuals + speed
    for (const d of drones) {
      if (!d.group.visible) continue;
      d.setAlertVisual(this.level);
      d.speedMul = droneSpeedMul;
    }
  }
}
