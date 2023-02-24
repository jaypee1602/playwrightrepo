import { Component } from '@angular/core';
import { TooltipPosition } from './tooltip.enums';

@Component({
  selector: 'do-tooltip',
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.scss'],
})
export class TooltipComponent {
  public top = 0;

  public left = 0;

  public title = '';

  public tooltip = '';

  public visible = false;

  public position: TooltipPosition = TooltipPosition.DEFAULT;

  public onClose = () => ({});
}
