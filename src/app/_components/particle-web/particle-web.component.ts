import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-particle-web',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  template: `
    <span #fish class="fish" hidden>
      <span class="fish-tail"></span>
      <span class="fish-fin"></span>
      <span class="fish-body"></span>
    </span>
  `,
  styles: [`
    :host {
      pointer-events: none;
    }

    :host::before {
      position: absolute;
      z-index: 1;
      inset: 0 0 auto;
      height: min(100svh, 60rem);
      background-image:
        linear-gradient(to right, var(--line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--line) 1px, transparent 1px);
      background-size: 45px 45px;
      mask-image: linear-gradient(rgb(0 0 0 / 32%), transparent 95%);
      content: '';
    }

    .fish {
      position: fixed;
      z-index: 4;
      top: 0;
      left: 0;
      width: 36px;
      height: 20px;
      filter: drop-shadow(0 2px 4px rgb(10 15 24 / 65%));
      pointer-events: none;
    }

    .fish-tail,
    .fish-fin,
    .fish-body {
      position: absolute;
    }

    .fish-tail {
      inset: 2px auto 2px 0;
      width: 14px;
      background: var(--accent);
      clip-path: polygon(0 0, 100% 45%, 100% 55%, 0 100%, 26% 50%);
      transform-origin: right center;
    }

    .fish.swimming .fish-tail {
      animation: fish-tail-stroke 220ms ease-in-out infinite alternate;
    }

    .fish-fin {
      top: 0;
      left: 15px;
      width: 11px;
      height: 9px;
      background: var(--accent);
      border-radius: 0 100% 0 0;
      transform: skewX(-22deg);
    }

    .fish-body {
      inset: 4px 0 2px 9px;
      border-radius: 62% 58% 55% 65%;
      background: linear-gradient(165deg, var(--accent-hover), var(--accent) 60%, #76a0d3);
    }

    .fish-body::before {
      position: absolute;
      top: 4px;
      right: 5px;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--on-accent);
      content: '';
    }

    .fish-body::after {
      position: absolute;
      top: 3px;
      right: 11px;
      width: 5px;
      height: 8px;
      border-right: 1px solid rgb(23 36 58 / 35%);
      border-radius: 50%;
      content: '';
    }

    @keyframes fish-tail-stroke {
      from { transform: rotate(-17deg) scaleX(0.75); }
      to { transform: rotate(17deg); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParticleWebComponent {
  private readonly fish = viewChild.required<ElementRef<HTMLElement>>('fish');
  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.followPointer()));
  }

  private followPointer(): void {
    const fish = this.fish().nativeElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    const followingDistance = 28;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let heading = 0;
    let frame: number | undefined;
    let previousTime = 0;

    const draw = () => {
      const upright = Math.cos(heading) < 0 ? -1 : 1;
      fish.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${heading}rad) scaleY(${upright})`;
    };

    const swim = (time: number) => {
      frame = undefined;
      const elapsed = Math.max(0, Math.min(time - previousTime, 32));
      previousTime = time;

      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      if (distance <= followingDistance + 1) {
        fish.classList.remove('swimming');
        return;
      }

      const step = Math.min((distance - followingDistance) * (1 - Math.exp(-elapsed / 135)), elapsed * 1.4);
      x += dx / distance * step;
      y += dy / distance * step;

      const turn = Math.atan2(dy, dx) - heading;
      const shortestTurn = Math.atan2(Math.sin(turn), Math.cos(turn));
      heading += shortestTurn * (1 - Math.exp(-elapsed / 70));
      draw();
      frame = window.requestAnimationFrame(swim);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;

      targetX = event.clientX;
      targetY = event.clientY;
      if (fish.hidden) {
        x = targetX + (targetX < window.innerWidth / 2 ? 64 : -64);
        y = targetY;
        heading = Math.atan2(targetY - y, targetX - x);
        draw();
        fish.hidden = false;
      }

      if (frame === undefined && Math.hypot(targetX - x, targetY - y) > followingDistance + 1) {
        fish.classList.add('swimming');
        previousTime = performance.now();
        frame = window.requestAnimationFrame(swim);
      }
    };

    const hide = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      fish.classList.remove('swimming');
      fish.hidden = true;
    };

    window.addEventListener('pointermove', move, options);
    document.documentElement.addEventListener('pointerleave', hide, options);
    window.addEventListener('blur', hide, options);
    reducedMotion.addEventListener('change', hide, options);
    this.destroyRef.onDestroy(() => {
      listeners.abort();
      hide();
    });
  }
}
