import { OverlayRef } from '@angular/cdk/overlay';
import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ComponentRef,
  ElementRef,
  HostListener,
  Injector,
  Input,
  Type,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { TealUIButtonComponent } from '../../components/atomic/button/button.component';
import { TealUIModalContentComponent, TealUIModalOptions } from './modal.service';
import { modalVariance } from './modal.variance';
import { normalizeClassInput } from './utils';

type Data = unknown;
type Return = unknown;

@Component({
  selector: 'tealui-modal-wrapper',
  standalone: true,
  imports: [CommonModule, TealUIButtonComponent],
  encapsulation: ViewEncapsulation.None, // use this to make tailwind styles work
  template: `
    <div
      [class]="modalClass"
      role="document"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      [style.width]="(options$ | async)?.width"
    >
      <div class="tw-flex tw-flex-row tw-justify-between tw-items-center tw-mb-6">
        <h2
          id="modal-title"
          class="tw-text-base tw-mt-1 !tw-font-medium"
          [ngClass]="{ 'tw-text-xl': isLargeModal }"
        >
          {{ (options$ | async)?.title }}
        </h2>
        <tealui-button class="-tw-mr-1" color="secondary" ghost="true" (click)="onCancel()" icon="matClose" />
      </div>
      @if ((options$ | async)?.description) {
        <p class="tw-text-sm tw-font-normal" [innerHTML]="(options$ | async)?.description"></p>
      } @else {
        <ng-template #modalContent></ng-template>
      }
      <div class="tw-mt-6 tw-flex tw-justify-end tw-gap-2">
        <tealui-button
          color="secondary"
          ghost="true"
          [size]="isLargeModal ? 'large' : 'medium'"
          *ngIf="!(options$ | async)?.hideCloseButton"
          (click)="onCancel()"
          >{{ (options$ | async)?.closeLabel || 'Close' }}
        </tealui-button>
        <tealui-button
          [size]="isLargeModal ? 'large' : 'medium'"
          [color]="(options$ | async)?.color"
          *ngIf="showSubmit"
          [disabled]="(isSubmitEnabled$ | async) !== true"
          (click)="onSubmit()"
        >
          {{ (options$ | async)?.submitLabel || 'Save' }}
        </tealui-button>
      </div>
    </div>
  `,
  host: {
    class: 'tealui-modal-wrapper tw-fixed tw-inset-0 tw-flex tw-justify-center tw-items-center tw-z-50',
    role: 'dialog',
    tabindex: '-1',
    'aria-modal': 'true',
    'aria-labelledby': 'modal-title',
    'aria-describedby': 'modal-description',
  },
})
export class TealUIModalWrapperComponent implements AfterViewInit {
  @ViewChild('modalContent', { read: ViewContainerRef }) contentRef!: ViewContainerRef;
  @Input() overlayRef?: OverlayRef;

  options$ = new BehaviorSubject<TealUIModalOptions<Data> | null>(null);

  private componentInstance?: TealUIModalContentComponent<unknown>;
  private resolve!: (value: Return | undefined) => void;
  protected isSubmitEnabled$ = of(true);
  protected showCancel$ = of(true);
  protected showSubmit = true;

  private pendingInit: {
    component: Type<unknown>;
    options: TealUIModalOptions<unknown>;
    resolve: (value: Return | undefined) => void;
  } | null = null;

  constructor(private hostRef: ElementRef<HTMLElement>) {}

  get modalClass(): string {
    const options = this.options$.getValue();
    return [
      modalVariance({
        size: options?.size ?? 'md',
        color: options?.color ?? 'primary',
      }),
      normalizeClassInput(options?.panelClass),
    ].join(' ');
  }

  get isLargeModal(): boolean {
    const options = this.options$.getValue();
    return options?.size === 'lg' || options?.size === 'xl' || options?.size === 'full';
  }

  initInjection(
    component: Type<TealUIModalContentComponent<Return>>,
    options: TealUIModalOptions<Data>,
    resolve: (value: Return) => void,
  ) {
    this.pendingInit = { component, options, resolve };
  }

  ngAfterViewInit(): void {
    queueMicrotask(() => {
      this.hostRef.nativeElement.focus();
    });

    if (!this.pendingInit) return;
    const { component, options, resolve } = this.pendingInit;

    this.options$.next({
      closeLabel: 'Close',
      submitLabel: 'Save',
      hasBackdrop: true,
      backdropClass: '',
      panelClass: '',
      size: 'md',
      disableClose: false,
      ...options,
    });

    this.injectContent(component, options, resolve);
    this.pendingInit = null;
  }

  private async injectContent(
    component: Type<TealUIModalContentComponent<Return>>,
    options: TealUIModalOptions<Data>,
    resolve: (value: Return | undefined) => void,
  ) {
    this.resolve = resolve;

    const injector = Injector.create({
      providers: [{ provide: 'initialData', useValue: options.data }],
    });

    const componentRef: ComponentRef<TealUIModalContentComponent<Return>> = component
      ? this.contentRef?.createComponent(component, { injector })
      : undefined;

    this.componentInstance = componentRef?.instance;

    if (this.componentInstance) {
      // allow the submit button to be disabled
      if (this.componentInstance.canSubmit === undefined) {
        // hide the submit button if canSubmit is undefined
        this.showSubmit = false;
      } else if (typeof this.componentInstance.canSubmit === 'boolean') {
        this.isSubmitEnabled$ = of(this.componentInstance.canSubmit);
      } else if (this.componentInstance.canSubmit instanceof Observable) {
        this.isSubmitEnabled$ = this.componentInstance.canSubmit;
      }
    }

    this.overlayRef?.backdropClick().subscribe(() => {
      if (!this.options$.getValue()?.disableClose) this.onCancel();
    });
  }

  // make sure the modal is closed when the user presses the escape key
  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: KeyboardEvent) {
    if (!this.options$.getValue()?.disableClose) {
      this.onCancel();
      event.stopPropagation();
    }
  }

  async onSubmit() {
    if (!this.componentInstance) {
      // When there is only a description without form, return true
      this.resolve(true);
    } else {
      const result = await this.componentInstance.submit();
      this.resolve(result);
    }
    this.cleanup();
  }

  onCancel() {
    if (this.options$.getValue()?.disableClose) return;
    this.resolve(undefined);
    this.cleanup();
  }

  private cleanup() {
    this.overlayRef?.dispose();
  }
}
