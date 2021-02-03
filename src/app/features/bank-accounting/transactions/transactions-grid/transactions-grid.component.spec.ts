import { TranslateModule } from '@ngx-translate/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsGridComponent} from './transactions-grid.component';
import {MatPaginatorModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';

describe('TransactionsGridComponent', () => {
  let component: TransactionsGridComponent;
  let fixture: ComponentFixture<TransactionsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsGridComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot()
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
