import { Component, OnInit } from '@angular/core';
import {select, Store} from '@ngrx/store';
import {selectToken} from '../../core/store/auth/auth.selectors';
import { selectInitDataLoaded } from '../../core/store/app/app.selectors';
import { map } from 'rxjs/operators';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  initDataLoaded$: Observable<boolean>;

  constructor(private store: Store<any>) {
    this.initDataLoaded$ = store.select(selectInitDataLoaded);
  }

  ngOnInit() {
    // this.initDataLoaded$ = this.store.pipe(
    //   select(selectInitDataLoaded),
    // );
  }

}
