import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * @deprecated please use `tealui-button` instead
 */
@Component({
  selector: 'teal-button',
  styleUrls: ['./button.component.scss'],
  template: `
    <button
      class="btn"
      [disabled]="disabled"
      (click)="onButtonClick($event)"
      (keyup)="onKeyUp($event)"
      [attr.type]="type"
      [ngClass]="{
        'btn--primary': buttonClass === 'primary',
        'btn--secondary': buttonClass === 'secondary',
        'btn--tertiary': buttonClass === 'tertiary',
        'btn--negative': buttonClass === 'negative',
        'btn--ghost': buttonClass === 'ghost',
        'icon-only': !!iconOnly,
        small: size === 'small',
        medium: size === 'medium',
        large: size === 'large',
      }"
    >
      <mat-icon *ngIf="iconBefore || iconOnly">{{ iconBefore || iconOnly }}</mat-icon>
      <ng-container *ngIf="!iconOnly">{{ text ? text : '' }}</ng-container>
    </button>
  `,
})
export class ButtonComponent {
  @Input() public type: string;

  @Input() public buttonClass: 'primary' | 'secondary' | 'tertiary' | 'negative' | 'ghost';

  @Input() public iconOnly: string;

  @Input() public iconBefore: string;

  @Input() public iconAfter: string;

  @Input() public text: string | number;

  @Input() public disabled: boolean;

  @Input() public size: 'small' | 'medium' | 'large';

  @Output() public buttonClickHandler = new EventEmitter<Event>();

  @Output() public keyUpEvent = new EventEmitter<Event>();

  public onButtonClick(event: Event): void {
    this.buttonClickHandler.emit(event);
  }

  public onKeyUp(event: Event): void {
    this.keyUpEvent.emit(event);
  }
}
