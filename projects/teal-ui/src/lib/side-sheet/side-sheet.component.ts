import { Component, Input } from '@angular/core';
import { MatDrawerMode } from '@angular/material/sidenav';

@Component({
  selector: 'teal-side-sheet',
  templateUrl: './side-sheet.component.html',
  styleUrls: ['./side-sheet.component.scss'],
})
export class SideSheetComponent {
  @Input() public isOpen: boolean;

  @Input() public sideSheetWidth: number;

  @Input() public sideMode: MatDrawerMode;
}
