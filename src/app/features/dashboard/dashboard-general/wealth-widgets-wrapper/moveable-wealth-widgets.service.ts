import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable()
export class MoveableWealthWidgetsService {
  public isWealthWidgetsEditMode = false;

  private wealthWidgetsOrderSubject = new BehaviorSubject<number[]>([]);

  public wealthWidgetsOrder$ = this.wealthWidgetsOrderSubject.asObservable();

  public onSaveTrigger = new Subject<boolean>();

  public setWealthWidgetsEditMode(value: boolean): void {
    this.isWealthWidgetsEditMode = value;
  }

  public setWealthWidgetsOrder(order: number[]): void {
    this.wealthWidgetsOrderSubject.next(order);
  }

  public saveWealthWidgetsLayout(): void {
    this.isWealthWidgetsEditMode = false;
    this.onSaveTrigger.next(true);
  }
}
