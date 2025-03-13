import { Component, Input } from '@angular/core';
import { MatDrawerMode } from '@angular/material/sidenav';

/**
 * @deprecated
 */
@Component({
  selector: 'teal-side-sheet',
  templateUrl: './side-sheet.component.html',
  styleUrls: ['./side-sheet.component.scss'],
})
/**
 * Component representing a side sheet.
 */
export class SideSheetComponent {
  /**
   * Indicates whether the side sheet is open.
   */
  @Input() public isOpen: boolean;

  /**
   * Width of the side sheet in percent.
   */
  @Input() public sideSheetWidth: number;

  /**
   * Minimum width of the side sheet in pixels.
   */
  @Input() public sideSheetMinWidth: number = 0;

  /**
   * Mode of the side sheet, which determines its behavior.
   */
  @Input() public sideMode: MatDrawerMode;
}
