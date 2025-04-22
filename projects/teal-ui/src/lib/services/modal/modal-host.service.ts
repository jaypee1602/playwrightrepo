import {
  Overlay,
  OverlayConfig,
  OverlayRef
} from '@angular/cdk/overlay';
import {
  ComponentPortal
} from '@angular/cdk/portal';
import { Injectable, Type } from '@angular/core';
import { TealUIModalWrapperComponent } from './modal-wrapper.component';
import { TealUIModalContentComponent, TealUIModalOptions } from './modal.service';
import { normalizeClassInput } from './utils';

@Injectable({ providedIn: 'root' })
export class TealUIModalHostService {
  private currentOverlayRef: OverlayRef | null = null;

  constructor(private overlay: Overlay) { }

  openModal<Data, Return>(
    component: Type<TealUIModalContentComponent<Return>>,
    options: TealUIModalOptions<Data>
  ): Promise<Return> {
    if (this.currentOverlayRef) {
      throw new Error('A modal is already open. Please close it before opening a new one.');
    }

    const overlayRef = this.createOverlay(options);
    this.currentOverlayRef = overlayRef;

    return new Promise<Return>((resolve) => {
      const portal = new ComponentPortal(TealUIModalWrapperComponent);
      const wrapperRef = overlayRef.attach(portal);

      wrapperRef.instance.overlayRef = overlayRef;

      wrapperRef.instance.initInjection(
        component,
        options,
        (result: Return) => {
          resolve(result);
          this.disposeOverlay();
        }
      );

    });
  }

  private disposeOverlay() {
    if (this.currentOverlayRef) {
      this.currentOverlayRef.dispose();
      this.currentOverlayRef = null;
    }
  }


  private createOverlay(options: TealUIModalOptions<any>): OverlayRef {
    const positionStrategy = this.overlay.position()
      .global()
      .centerHorizontally()
      .centerVertically();

    const overlayConfig = new OverlayConfig({
      hasBackdrop: options.hasBackdrop ?? true,
      backdropClass: normalizeClassInput(options.backdropClass ?? 'tw-fixed tw-inset-0 tw-bg-black/25 tw-opacity-100'),
      panelClass: normalizeClassInput(options.panelClass),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      positionStrategy
    });

    return this.overlay.create(overlayConfig);
  }
}
