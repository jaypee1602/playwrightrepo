import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable()
export class MoveableWidgetsService {
  public isEditMode = false;

  public isWealthWidgetsEditMode = false;

  private wealthWidgetsOrderSubject = new BehaviorSubject<number[]>([]);

  public wealthWidgetsOrder$ = this.wealthWidgetsOrderSubject.asObservable();

  public onSaveTrigger = new Subject<boolean>();

  public onRemovedWidgetsTrigger = new Subject<boolean>();

  public removedWidgets = [];

  public setEditMode(value: boolean): void {
    this.isEditMode = value;
  }

  public setWealthWidgetsEditMode(value: boolean): void {
    this.isWealthWidgetsEditMode = value;
  }

  public openRemovedWidges(value: boolean): void {
    this.onRemovedWidgetsTrigger.next(value);
  }

  public saveLayout(): void {
    this.isEditMode = false;
    this.onSaveTrigger.next(true);
  }

  public setWealthWidgetsOrder(order: number[]): void {
    this.wealthWidgetsOrderSubject.next(order);
  }

  public saveWealthWidgetsLayout(): void {
    this.isWealthWidgetsEditMode = false;
    this.onSaveTrigger.next(true);
  }
}
