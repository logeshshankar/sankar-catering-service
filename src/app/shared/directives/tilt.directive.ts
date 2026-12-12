import { Directive, ElementRef, inject, input, NgZone, OnDestroy, OnInit } from '@angular/core';

/**
 * Adds a pointer-driven 3D tilt and a soft light sheen to its host.
 * The effect is disabled for touch devices and when the visitor asks for reduced motion.
 *
 * Usage:
 *   <article appTilt>...</article>
 *   <div appTilt [tiltMax]="10" [tiltScale]="1.03" [tiltGlare]="0.3">...</div>
 */
@Directive({ selector: '[appTilt]' })
export class TiltDirective implements OnInit, OnDestroy {
  /** Maximum rotation in degrees. */
  readonly tiltMax = input(7);
  /** Scale applied while the pointer is over the element. */
  readonly tiltScale = input(1.02);
  /** Sheen strength between 0 and 1; 0 turns the sheen off. */
  readonly tiltGlare = input(0.22);

  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly zone = inject(NgZone);
  private frame = 0;
  private pointer = { x: 0.5, y: 0.5 };
  private enabled = false;

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    this.enabled = !reduce && !coarse && this.tiltMax() > 0;
    if (!this.enabled) return;

    const el = this.host.nativeElement;
    el.classList.add('tilt-ready');
    el.style.setProperty('--tilt-glare', String(this.tiltGlare()));
    el.style.setProperty('--tilt-x', '50%');
    el.style.setProperty('--tilt-y', '50%');

    // Run outside Angular so pointer movement never triggers change detection.
    this.zone.runOutsideAngular(() => {
      el.addEventListener('pointermove', this.onMove, { passive: true });
      el.addEventListener('pointerleave', this.onLeave);
      el.addEventListener('pointercancel', this.onLeave);
    });
  }

  ngOnDestroy(): void {
    if (this.frame) cancelAnimationFrame(this.frame);
    if (!this.enabled) return;

    const el = this.host.nativeElement;
    el.removeEventListener('pointermove', this.onMove);
    el.removeEventListener('pointerleave', this.onLeave);
    el.removeEventListener('pointercancel', this.onLeave);
    el.classList.remove('is-tilting', 'tilt-ready');
  }

  private readonly onMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;

    const el = this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    this.pointer.x = (event.clientX - rect.left) / rect.width;
    this.pointer.y = (event.clientY - rect.top) / rect.height;
    el.classList.add('is-tilting');

    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const max = this.tiltMax();
      const rotateX = (0.5 - this.pointer.y) * max * 2;
      const rotateY = (this.pointer.x - 0.5) * max * 2;

      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${this.tiltScale()})`;
      el.style.setProperty('--tilt-x', `${(this.pointer.x * 100).toFixed(2)}%`);
      el.style.setProperty('--tilt-y', `${(this.pointer.y * 100).toFixed(2)}%`);
    });
  };

  private readonly onLeave = (): void => {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }

    const el = this.host.nativeElement;
    el.classList.remove('is-tilting');
    el.style.transform = '';
    el.style.setProperty('--tilt-x', '50%');
    el.style.setProperty('--tilt-y', '50%');
  };
}
