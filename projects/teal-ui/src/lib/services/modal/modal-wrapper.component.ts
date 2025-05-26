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
    >
      <div class="tw-flex tw-flex-row tw-justify-between tw-items-center tw-mb-6">
        <h2 id="modal-title" class="tw-text-base tw-mt-1 !tw-font-medium">{{ (options$ | async)?.title }}</h2>
        <tealui-button class="-tw-mr-1" color="secondary" ghost="true" (click)="onCancel()" icon="matClose" />
      </div>
      <div class="tw-max-h-[80%] tw-overflow-y-auto tw-pt-1 tw-pr-4 -tw-mr-2">
        @if ((options$ | async)?.description) {
          <p class="tw-text-sm tw-font-normal">{{ (options$ | async)?.description }}</p>
        } @else {
          <ng-template #modalContent></ng-template>
        }
      </div>
      <div class="tw-mt-6 tw-pr-2 tw-flex tw-justify-end tw-gap-2">
        <tealui-button
          color="secondary"
          ghost="true"
          *ngIf="!(options$ | async)?.hideCloseButton"
          (click)="onCancel()"
          >{{ (options$ | async)?.closeLabel || 'Close' }}
        </tealui-button>
        <tealui-button
          *ngIf="(showEdit$ | async) === true && (isEditing$ | async) !== true"
          color="secondary"
          [disabled]="(isEditEnabled$ | async) !== true"
          [loading]="(isEditing$ | async) === true"
          (click)="onEdit()"
        >
          {{ (options$ | async)?.editLabel || 'Edit' }}
        </tealui-button>
        <tealui-button
          *ngIf="(showSubmit && (showEdit$ | async) !== true) || (isEditing$ | async) === true"
          [color]="(options$ | async)?.color"
          [disabled]="(isSubmitEnabled$ | async) !== true"
          [loading]="(isSubmiting$ | async) === true"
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

  protected showCancel$ = of(true);

  protected isEditEnabled$ = of(true);
  protected isEditing$ = new BehaviorSubject<boolean>(false);
  protected showEdit$ = of(false);

  protected isSubmitEnabled$ = of(true);
  protected isSubmiting$ = new BehaviorSubject<boolean>(false);
  protected showSubmit = true;

  private pendingInit: {
    component: Type<unknown>;
    options: TealUIModalOptions<unknown>;
    resolve: (value: Return | undefined) => void;
  } | null = null;

  constructor(private hostRef: ElementRef<HTMLElement>) { }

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
      editLabel: 'Edit',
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

    const componentRef: ComponentRef<TealUIModalContentComponent<Return>> = this.contentRef.createComponent(
      component,
      { injector },
    );

    this.componentInstance = componentRef.instance;

    // allow the submit button to be disabled
    if (this.componentInstance.canSubmit === undefined) {
      // hide the submit button if canSubmit is undefined
      this.showSubmit = false;
    } else if (typeof this.componentInstance.canSubmit === 'boolean') {
      this.isSubmitEnabled$ = of(this.componentInstance.canSubmit);
    } else if (this.componentInstance.canSubmit instanceof Observable) {
      this.isSubmitEnabled$ = this.componentInstance.canSubmit;
    }

    // allow the edit button to be disabled
    if (typeof this.componentInstance.canEdit === 'boolean') {
      this.isEditEnabled$ = of(this.componentInstance.canEdit);
    } else if (this.componentInstance.canEdit instanceof Observable) {
      this.isEditEnabled$ = this.componentInstance.canEdit;
    }

    if (typeof this.componentInstance.showEdit === 'boolean') {
      this.showEdit$ = of(this.componentInstance.showEdit);
    } else if (this.componentInstance.showEdit instanceof Observable) {
      this.showEdit$ = this.componentInstance.showEdit;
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
      // When there is only a description, the modal should close on the primary button
      this.onCancel();
      return;
    }

    this.isEditing$.next(false);
    this.isSubmiting$.next(true);
    const result = await this.componentInstance.submit();
    this.isSubmiting$.next(false);

    this.resolve(result);
    this.cleanup();
  }

  async onEdit() {
    if (!this.componentInstance) {
      return;
    }

    this.isEditing$.next(true);
    this.componentInstance.edit();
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
