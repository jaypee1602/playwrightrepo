import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    EventEmitter,
    HostBinding,
    Input,
    Output,
    ViewChild
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { cva, VariantProps } from 'class-variance-authority';

import * as baselineIcons from '@ng-icons/material-icons/baseline';

import { TealUIButtonComponent } from '../button/button.component';

const host = cva([
    'tealui-input',
    'tw-border tw-border-solid tw-rounded-lg tw-bg-transparent tw-p-1',
    'tw-flex'
], {
    variants: {
        disabled: {
            false: [""],
            true: ["disabled"],
        },
        ghost: {
            false: [],
            true: [],
        },
    },
    compoundVariants: [
        {
            disabled: true,
            ghost:  true,
            class: "tw-border-transparent",
        },
        {
            disabled: false,
            ghost:  true,
            class: "tw-border-transparent",
        },
        {
            disabled: false,
            ghost:  false,
            class: "tw-border-red-100",
        },
        {
            disabled: true,
            ghost:  false,
            class: "tw-border-red-100",
        },
    ],
    defaultVariants: {
        disabled: false,
    },
});

const input = cva([
    'bg-transparent tw-inline tw-rounded-lg focus:tw-outline-none'
], {
    variants: {
    },
    defaultVariants: {
    },
});

export type InputProps = VariantProps<typeof host>;

@Component({
    standalone: true,
    selector: 'tealui-input',
    templateUrl: 'input.component.html',
    imports: [CommonModule, NgIcon, TealUIButtonComponent],
    viewProviders: [provideIcons({ ...baselineIcons })],
})
export class TealUIInputComponent {

    constructor() {
        throw new Error("DO NOT USE");
    }
    

    @ViewChild('ref') content: ElementRef<HTMLSpanElement>;

    /**
     * Displays the input in a ghost style with a transparent background and no border
     * @optional
     */
    @Input()
    ghost = false;

    /**
     * The name of the input.
     */
    @Input()
    name?: string;

    /**
     * The id of the input.
     */
    @Input()
    id?: string;

    /**
     * The value of the input.
     */
    @Input()
    value: string = "";

    /**
     * The placeholder of the input.
     */
    @Input()
    placeholder?: string;

    /**
     * Disables the input
     * @optional
     */
    @Input()
    disabled = false;

    /**
    * Clear the input
    * @optional
    */
    @Input()
    clearable = true;

    /**
     * Additional classes to apply to the input.
     * @optional
     */
    @Input()
    class?: string;

    /**
     * 
     */
    @Output()
    onChange = new EventEmitter<string>();

    /**
     * Gets the classes for the input.
     */
    // @HostBinding('class')
    get classes(): string {
        return [
            this.class ?? '',
            host({
                ghost: this.ghost,
                disabled: this.disabled,
            }),
        ].join(' ');
    }

    get inputClasses(): string {
        return input();
    }

    get attrDisabled() {
        return this.disabled ? true : null;
    }

    get attrAriaDisabled() {
        return this.disabled ? true : null;
    }

    get canClear() {
        return this.value && this.value.length > 0 && !this.disabled && this.clearable;
    }

    get _placeholder() {
        return this.placeholder ? this.placeholder : '';
    }

    inputChange(e: Event) {
        const target = e.target as HTMLInputElement;
        this.value = target.value;
        this.onChange.emit(this.value);
    }

    clear() {
        this.value = '';
        this.onChange.emit('');
    }
}
