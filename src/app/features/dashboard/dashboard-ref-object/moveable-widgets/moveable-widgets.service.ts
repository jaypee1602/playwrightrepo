import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()
export class MoveableWidgetsService {
  public isEditMode = false;

  public onSaveTrigger = new Subject<boolean>();

  public onRemovedWidgetsTrigger = new Subject<boolean>();

  public removedWidgets = [];

  public setEditMode(value: boolean): void {
    this.isEditMode = value;
  }

  public openRemovedWidges(value: boolean): void {
    this.onRemovedWidgetsTrigger.next(value);
  }

  public saveLayout(): void {
    this.isEditMode = false;
    this.onSaveTrigger.next(true);
  }
}
