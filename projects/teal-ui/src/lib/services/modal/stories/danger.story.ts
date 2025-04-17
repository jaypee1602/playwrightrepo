import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { TealUIButtonComponent, TealUIModalContentComponent, TealUIModalService } from '@teal-ui';
import { BehaviorSubject } from 'rxjs';
import { z } from 'zod';

const schema = z.object({
    check: z.union([
        z.literal('delete'),
        z.literal('Delete'),
        z.literal('DELETE'),
    ])
});

@Component({
    selector: 'storybook-danger-modal',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" class="tw-flex tw-flex-col tw-gap-4">
      <label class="tw-flex tw-flex-col">
        <input formControlName="check" type="text" class="input" placeholder="Please enter 'delete'" />
      </label>
    </form>
  `
})
export class StorybookDangerModalComponent implements TealUIModalContentComponent<{ name: string }> {
    form: FormGroup;

    canSubmit: BehaviorSubject<boolean> = new BehaviorSubject(false);

    constructor(
        private fb: FormBuilder,
    ) {
        this.form = this.fb.group({
            check: ['', Validators.required]
        });

        this.form.valueChanges.subscribe(() => {
            const valid = schema.safeParse(this.form.value).success;
            this.canSubmit.next(valid);
        });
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
    selector: 'storybook-danger-modal-button',
    standalone: true,
    imports: [CommonModule, TealUIButtonComponent],
    template: `<tealui-button (click)="openModal()">Open Modal</tealui-button>`,
})
export class StorybookDangerModalButton {
    constructor(private modalService: TealUIModalService) { }

    openModal() {
        this.modalService.open(StorybookDangerModalComponent, {
            title: 'Are you sure you want to delete this item?',
            closeLabel: 'Cancel',
            submitLabel: 'Delete',
            size: 'md',
            disableClose: false,
            color: 'danger'
        }).then((result) => {
            console.log('Modal result:', result);
        })
    }
}

