import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * @deprecated please use `tealui-button` instead
 */
@Component({
  selector: 'teal-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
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
