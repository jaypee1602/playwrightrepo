import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { CashBookFieldsComponent } from './cash-book-fields.component';

describe('CashBookFieldsComponent', () => {
  let component: CashBookFieldsComponent;
  let fixture: ComponentFixture<CashBookFieldsComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [CashBookFieldsComponent],
        imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), RefObjectSelectModule],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBookFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
