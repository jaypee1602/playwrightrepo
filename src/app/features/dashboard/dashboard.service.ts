import { Injectable } from '@angular/core';
import { BehaviorSubject, distinct, distinctUntilChanged } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {
    editing$ = new BehaviorSubject<boolean>(false);
    addWidgets$ = new BehaviorSubject<boolean>(false);
}
