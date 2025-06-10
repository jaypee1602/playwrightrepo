import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, ElementRef, EventEmitter, forwardRef, input, model, output, Provider, signal, ViewChild } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { TealUIButtonComponent, TealUIIconComponent, TealUISpinnerComponent } from "@teal-ui";
import { ImageInputVariance, ImageInputOverlayVariance } from "./image-input.variance";
import { DndDirective } from "./dnd.directive";
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";

const TEALUI_IMAGE_INPUT_VALUE_ACCESSOR: Provider = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TealUIImageInputComponent),
    multi: true,
};

@Component({
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'tealui-image-input',
    imports: [
        CommonModule,
        TranslateModule,
        TealUIButtonComponent,
        TealUIIconComponent,
        TealUISpinnerComponent,
        DndDirective,
        ReactiveFormsModule,
    ],
    providers: [TEALUI_IMAGE_INPUT_VALUE_ACCESSOR],
    template: `
        <div 
            [style.backgroundImage]="backgroundUrl()"
            (click)="onClick()" 
            [class]="classes"
        >
                <div 
                    appDnd 
                    (fileDropped)="onFileDropped($event)" 
                    [class]="overlayClasses"
                    [attr.data-error]="this.failed()"
                    [attr.data-readonly]="this.readonly()"
                    [attr.data-empty]="this.showUpload()"
                >
                    <input 
                        #fileInput
                        type="file"  
                        class="tw-hidden"
                        accept="image/bmp, image/jpeg, image/png, image/tiff"
                        (change)="onFileChange($event)"
                    />
                    
                    @if (icon() && !hasProgress()) {
                        <tealui-icon [name]="icon()" class="!tw-h-8 !tw-w-8 !tw-fill-inherit" />
                    }

                    @if (hasProgress()) {
                        <tealui-spinner [size]="8" [progress]="progress()" [failed]="failed()" />
                    }
                    
                    @if (!hasProgress() && !failed()) {
                    <p class="tw-m-0 tw-p-0">
                        {{ placeholder() }}
                    </p>
                    } 
                    
                    @if (failed()) {
                        <p class="tw-m-0 tw-p-0 tw-text-tomato-500">
                            {{ error() }}
                        </p>
                    }  

                    @if (canClear()) {
                        <p class="tw-m-0 tw-p-2 tw-mt-6 tw-text-xs hover:tw-underline" (click)="onClear($event)">
                            {{ clear() }}
                        </p>
                    }
                </div>
        </div>
    `
})
export class TealUIImageInputComponent implements ControlValueAccessor {

    @ViewChild('fileInput') fileInput: ElementRef<HTMLInputElement>;

    icon = input<string>("monoCloudUpload");

    /** The internal name of the input, often used in form submissions. */
    name = input<string | undefined>(undefined);

    /** The unique ID of the input, useful for associating with a label. */
    id = input<string | undefined>(undefined);

    /** The current value of the input, bound to the model. */
    value = input<string>();

    /** Used for Angular Reactive Forms to bind the field to a FormControl. */
    formControlName = input<string | undefined>(undefined);
    formValue = signal<string | undefined>(undefined);

    /** Disables the input field when true. */
    readonly = input<boolean>(false);

    disabled = input<boolean>(false);

    /** Shows a clear button to reset the input value. */
    clearable = input<boolean>(true);

    clear = input<string | undefined>("Clear");

    /** Enables a transparent (ghost) style for the input. */
    ghost = input<boolean>(false);

    /** Indicates an error state – can be a boolean or an error message. */
    error = input<boolean | string>(false);

    /** Placeholder text displayed when the input is empty. */
    placeholder = input<string | undefined>(undefined);

    /** Additional CSS classes for customizing the input’s appearance. */
    class = input<string | undefined>(undefined);

    /**
   * The loading state of the item.
   */
    loading = input<boolean>(false);

    /**
     * The loading state of the item.
     */
    progress = input<number | false | null>();

    /** Emits when the input value changes. */
    changed = output<File>();

    private _disabled = signal<boolean>(false);
    private _touched = signal<boolean>(false);
    private data = signal<string | undefined>(undefined);
    protected _onTouched = new EventEmitter();

    protected hasProgress = computed(() => {
        const progress = this.progress();
        const r = (progress === undefined || progress === null || progress === false)
        return !r;
    });

    protected failed = computed(() => this.error() === true || (typeof this.error() === 'string' && this.error().toString().length > 0));
    protected showUpload = computed(() => this.backgroundUrl().length === 0);
    protected backgroundUrl = computed(() => {

        if (this._touched()) {
            if (this.data() && this.data().length > 0) {
                return `url(${this.data()})`;
            } else {
                return '';
            }
        }

        if (this.formValue() && this.formValue().length > 0) {
            return `url(${this.formValue()})`;
        }

        if (this.value() && this.value().length > 0) {
            return `url(${this.value()})`;
        }

        return '';
    });
    protected canClear = computed(() => {
        const isDisabled = this.readonly() || this._disabled() || this.disabled();
        const isClearable = this.clearable();

        if (isDisabled) { return false; }
        if (!isClearable) { return false; }

        return !this.showUpload();
    });

    constructor(private cdRef: ChangeDetectorRef) {
        this._onTouched.subscribe(() => (this._touched.set(true)));
    }

    private setData(file: File | null) {
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                this.data.set(reader.result as string);
                this.cdRef.detectChanges();
            };
        } else {
            this.data.set(null);
            this.cdRef.detectChanges();
        }

        this.changed.emit(file);
        this._onTouched.emit();
    }

    onClick() {
        if (this.fileInput && !this.readonly() && !this._disabled() && !this.disabled()) {
            this.fileInput.nativeElement.click();
        }
    }

    onClear(e) {
        e.stopPropagation();
        e.preventDefault();
        this.setData(null);
    }

    onFileChange(event: InputEvent) {
        const target = event.target as HTMLInputElement;
        if (target.files && target.files.length > 0) {
            this.setData(target.files[0]);
            target.value = '';
        }
    }

    onFileDropped(event: FileList) {
        const file = event.item(0);
        if (file) {
            this.setData(file);
        }
    }

    get classes(): string {
        return ImageInputVariance({
            class: this.class(),
            ghost: this.ghost(),
            error: this.failed(),
            loading: this.loading(),
            readonly: this.readonly(),
            empty: this.showUpload(),
        });
    }

    get overlayClasses(): string {
        return ImageInputOverlayVariance({
            error: this.failed(),
            readonly: this.readonly(),
            empty: this.showUpload(),
            upload: this.hasProgress(),
        });
    }

    // Reactive Forms
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    writeValue(obj: any): void {
        this.formValue.update(() => obj);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    registerOnChange(fn: any): void {
        this.changed.subscribe(fn);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    registerOnTouched(fn: any): void {
        this._onTouched.subscribe(fn);
    }

    setDisabledState?(isDisabled: boolean): void {
        this._disabled.set(isDisabled);
    }
}

