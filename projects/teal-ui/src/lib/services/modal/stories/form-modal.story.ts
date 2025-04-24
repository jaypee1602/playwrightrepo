import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { TealUIButtonComponent, TealUIModalContentComponent, TealUIModalService } from '@teal-ui';
import { BehaviorSubject } from 'rxjs';
import { z } from 'zod';

const schema = z.object({
    name: z.string().min(5)
});

@Component({
    selector: 'storybook-form-modal',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" class="tw-flex tw-flex-col tw-gap-4">
      <label class="tw-flex tw-flex-col">
        <span class="tw-text-sm tw-text-gray-700 dark:tw-text-gray-200">Name</span>
        <input formControlName="name" type="text" class="input" placeholder="Enter 5 characters" />
      </label>
    </form>
  `
})
export class StorybookFormModalComponent implements TealUIModalContentComponent<{ name: string }> {
    form: FormGroup;

    canSubmit: BehaviorSubject<boolean> = new BehaviorSubject(false);

    constructor(
        private fb: FormBuilder,
        @Inject('initialData') public initialData: { name: string },

    ) {
        this.form = this.fb.group({
            name: ['', Validators.required]
        });

        this.form.valueChanges.subscribe(() => {
            const valid = schema.safeParse(this.form.value).success;
            this.canSubmit.next(valid);
        });

        this.form.setValue(initialData);
    }

    set data(value: { name: string } | undefined) {
        if (value) {
            this.form.patchValue(value);
        }
    }

    get data(): { name: string } {
        return this.form.value;
    }

    submit(): { name: string } {
        return this.form.value;
    }
}

@Component({
    selector: 'storybook-form-modal-button',
    standalone: true,
    imports: [CommonModule, TealUIButtonComponent],
    template: `<tealui-button (click)="openModal()">Open Modal</tealui-button>`,
})
export class StorybookFormModalButton {
    constructor(private modalService: TealUIModalService) { }

    openModal() {
        this.modalService.open(StorybookFormModalComponent, {
            data: { name: 'Max Mustermann' },
            title: 'Edit User',
            closeLabel: 'Cancel',
            submitLabel: 'Save',
            size: 'md',
            disableClose: false,
        }).then((result) => {
            console.log('Modal result:', result);
        })
    }
}

