import { Component, OnInit } from '@angular/core';
import {select, Store} from '@ngrx/store';
import {selectToken} from '../../core/store/auth/auth.selectors';
import { map } from 'rxjs/operators';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(private store: Store<any>) {
  }

  ngOnInit() {
    // this.initDataLoaded$ = this.store.pipe(
    //   select(selectInitDataLoaded),
    // );
  }

}
