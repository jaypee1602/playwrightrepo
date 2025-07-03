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
  signal,
  Type,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, of } from 'rxjs';
import { TealUIButtonComponent } from '../../components/atomic/button/button.component';
import { TealUIMenuPopoverComponent } from './modal-menu.components';
import {
  TealUIModalContentComponent,
  TealUIModalMenuCallback,
  TealUIModalMenuItem,
  TealUIModalMenuItemEditKey,
  TealUIModalOptions,
} from './modal.service';
import { modalVariance } from './modal.variance';
import { normalizeClassInput } from './utils';
import { TealUIPopoverComponent } from '../../components/atomic/popover/popover.component';
import { TealUIIconComponent } from '../../components/atomic/icon/icon.component';

type Data = unknown;
type Return = unknown;

/**
 * TealUIModalWrapperComponent
 *
 * A modal container component used by the ModalService to display dynamically injected content.
 *
 * The injected component (componentInstance) must follow a loose contract (TealUIModalContentComponent) to integrate with the modal wrapper.
 * This includes providing optional lifecycle methods and observable-based state signals.
 *
 * ## Expected interface of the injected component
 * The injected component may implement the following optional methods and properties:
 *
 * ### Methods
 * - `submit(): Promise<Return>` — Called when the user confirms the modal (e.g. clicks "Save").
 * - `edit?(): void` — Called when the modal enters edit mode (e.g. via "Edit" button or auto-start).
 * - `stopEdit?(): void` — Called when the modal exits edit mode (e.g. via "Cancel" button).
 *
 * ### Properties
 * - `canSubmit?: boolean | Observable<boolean>` — Controls whether the submit button is enabled.
 * - `canEdit?: boolean | Observable<boolean>` — Controls whether the edit button is enabled.
 * - `showEdit?: boolean | Observable<boolean>` — Controls visibility of the edit button.
 *
 * These methods and properties are dynamically checked and wired up by the wrapper.
 *
 * ## Behavior Summary
 * - `submit()` is called on submit and resolves the modal with a value.
 * - `edit()` / `stopEdit()` are called to toggle edit mode.
 * - `canSubmit`, `canEdit`, and `showEdit` control the visibility and enabled state of action buttons.
 *
 * The modal closes when:
 * - User clicks "Close"
 * - User clicks backdrop (unless `disableClose` is true)
 * - Escape key is pressed (unless `disableClose` is true)
 * - The injected component’s `submit()` returns and resolves
 */
@Component({
  selector: 'tealui-modal-wrapper',
  standalone: true,
  imports: [CommonModule, TealUIButtonComponent, TealUIPopoverComponent, TealUIIconComponent],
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
        <div class="tw-flex tw-justify-start tw-items-center tw-gap-2">
          @if (icon()) {
            <tealui-icon [name]="icon()" class="!tw-h-5 !tw-w-5 !tw-fill-teal-900" />
          }
          <h2
            id="modal-title"
            class="tw-text-base !tw-font-medium tw-leading-none tw-p-0 tw-m-0"
            [ngClass]="{ 'tw-text-xl': isLargeModal }"
          >
            {{ (options$ | async)?.title }}
          </h2>
        </div>
        <div class="tw-flex tw-flex-row tw-items-center">
          @if ((showMenu$ | async) === true) {
            <tealui-popover [contentClass]="menuContentClass" [contentData]="menu$ | async">
              <tealui-button ghost="true" icon="monoOptionsVertical" />
            </tealui-popover>
          }
          <tealui-button
            data-cy="button_modal_header_close"
            class="-tw-mr-1"
            color="secondary"
            ghost="true"
            (click)="onCancel()"
            icon="matClose"
          />
        </div>
      </div>
      <div class="tw-max-h-[80%] tw-overflow-y-auto tw-pt-1 tw-pr-4 -tw-mr-2">
        @if ((options$ | async)?.description) {
          <p class="tw-text-sm tw-font-normal" [innerHTML]="(options$ | async)?.description"></p>
        } @else {
          <ng-template #modalContent></ng-template>
        }
      </div>
      @if (pendingInit === null) {
        <div class="tw-mt-6 tw-pr-2 tw-flex tw-justify-end tw-gap-2">
          @if (
            (isEditing$ | async) !== true &&
            !(options$ | async)?.hideCloseButton &&
            (showEdit$ | async) !== true
          ) {
            <tealui-button
              data-cy="button_modal_close"
              color="secondary"
              ghost="true"
              [size]="isLargeModal ? 'large' : 'medium'"
              (click)="onCancel()"
            >
              {{ (options$ | async)?.closeLabel || 'Close' }}
            </tealui-button>
          }

          @if ((isEditing$ | async) === true) {
            <tealui-button
              data-cy="button_modal_cancel_edit"
              color="secondary"
              ghost="true"
              [size]="isLargeModal ? 'large' : 'medium'"
              (click)="onStopEdit()"
            >
              {{ (options$ | async)?.cancelLabel || 'Cancel' }}
            </tealui-button>
          }

          @if ((showEdit$ | async) === true && (isEditing$ | async) !== true) {
            <tealui-button
              data-cy="button_modal_edit"
              color="secondary"
              icon="monoEdit"
              [disabled]="(isEditEnabled$ | async) !== true"
              [loading]="(isEditing$ | async) === true"
              [size]="isLargeModal ? 'large' : 'medium'"
              (click)="onEdit()"
            >
              {{ (options$ | async)?.editLabel || 'Edit' }}
            </tealui-button>
          }

          @if ((showSubmit && (showEdit$ | async) !== true) || (isEditing$ | async) === true) {
            <tealui-button
              data-cy="button_modal_submit"
              [color]="(options$ | async)?.color"
              [disabled]="(isSubmitEnabled$ | async) !== true"
              [loading]="(isSubmiting$ | async) === true"
              [size]="isLargeModal ? 'large' : 'medium'"
              (click)="onSubmit()"
            >
              {{ (options$ | async)?.submitLabel || 'Save' }}
            </tealui-button>
          }
        </div>
      }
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
  menuContentClass = TealUIMenuPopoverComponent;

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

  protected icon = signal<string>(null);

  menu$ = new BehaviorSubject<{
    items: TealUIModalMenuItem[];
    onMenuItemClick?: TealUIModalMenuCallback;
  } | null>(null);

  protected pendingInit: {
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

  showMenu$ = combineLatest([this.isEditing$, this.menu$]).pipe(
    map(([isEditing, menu]) => !isEditing && menu !== null && menu.items.length > 0),
  );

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
    const {
      component,
      options: { menu, ...options },
      resolve,
    } = this.pendingInit;

    if (menu !== undefined && menu.length > 0) {
      this.menu$.next({
        items: menu,
        onMenuItemClick: async (item: TealUIModalMenuItem) => {
          if (item.id === TealUIModalMenuItemEditKey) {
            await this.onEdit();
          } else if (this.componentInstance?.onMenuItemClick) {
            const rest = await this.componentInstance.onMenuItemClick(item);

            // close then modal when the call requests close
            if (rest === 'close') {
              this.onCancel();
            }
          }

          return;
        },
      });
    }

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

    this.icon.set(options.icon ?? null);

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

    // auto start edit mode if the options specify it
    if (this.options$.getValue()?.edit === true) {
      this.onEdit();
    }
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
    let result;

    if (!this.componentInstance) {
      // When there is only a description without form, return true
      result = true;
    } else {
      // when there is a form, call the submit method
      this.isEditing$.next(false);
      this.isSubmiting$.next(true);
      result = await this.componentInstance.submit();
      this.isSubmiting$.next(false);
    }

    if (result) {
      this.resolve(result);
      this.cleanup();
    }
  }

  async onEdit() {
    if (!this.componentInstance) {
      return;
    }

    this.isEditing$.next(true);

    // tell then component to switch to edit mode
    // sometimes the component have no edit state
    if (this.componentInstance.edit) {
      this.componentInstance.edit();
    }
  }

  async onStopEdit() {
    if (!this.componentInstance) {
      return;
    }

    this.isEditing$.next(false);

    // tell then component to switch to stop edit mode
    // sometimes the component have no edit state
    if (this.componentInstance.stopEdit) {
      this.componentInstance.stopEdit();
    }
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
