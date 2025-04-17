import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { TealUIButtonComponent, TealUIModalContentComponent, TealUIModalService } from '@teal-ui';

@Component({
    selector: 'storybook-modal',
    standalone: true,
    imports: [CommonModule],
    template: `
    <p>Hello {{ data.name }}</p>
  `
})
export class StorybookModalComponent implements TealUIModalContentComponent<{ name: string }> {

    data!: { name: string };

    canSubmit = undefined;

    constructor(
        @Inject('initialData') public initialData: { name: string },
    ) {
        this.data = initialData;
    }

    submit() {
        return this.data
    }
}

@Component({
    selector: 'storybook-modal-button',
    standalone: true,
    imports: [CommonModule, TealUIButtonComponent],
    template: `<tealui-button (click)="openModal()">Open Modal</tealui-button>`,
})
export class StorybookModalButton {
    constructor(private modalService: TealUIModalService) { }

    openModal() {
        this.modalService.open(StorybookModalComponent, {
            data: { name: 'Max Mustermann' },
            title: 'My Modal',
            closeLabel: 'Close',
            size: 'md',
            disableClose: false,
        });
    }
}

