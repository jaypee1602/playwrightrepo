import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialogModule } from '@angular/material/dialog';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { CashBooksGridComponent } from './cash-books-grid/cash-books-grid.component';
import { CashBookFieldsComponent } from './cash-book-fields/cash-book-fields.component';
import { CashBooksComponent } from './cash-books.component';

describe('CashBooksComponent', () => {
  let component: CashBooksComponent;
  let fixture: ComponentFixture<CashBooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CashBooksComponent, CashBookFieldsComponent, CashBooksGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        RouterModule.forRoot([]),
        BrowserAnimationsModule,
        RefObjectSelectModule,
        CardViewModule,
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
        TealUIModule,
      ],
      providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
