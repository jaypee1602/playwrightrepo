import { TranslateModule } from '@ngx-translate/core';
import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsGridComponent} from './transactions-grid.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';

describe('TransactionsGridComponent', () => {
  let component: TransactionsGridComponent;
  let fixture: ComponentFixture<TransactionsGridComponent>;

  beforeEach(waitForAsync(() => {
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
