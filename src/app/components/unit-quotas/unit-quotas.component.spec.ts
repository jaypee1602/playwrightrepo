import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { UnitQuotasComponent } from './unit-quotas.component';

describe('UnitQuotasComponent', () => {
  let component: UnitQuotasComponent;
  let fixture: ComponentFixture<UnitQuotasComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [UnitQuotasComponent],
        imports: [SharedTestModule.forRoot(), NumberInputModule, TranslateModule.forRoot()],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(UnitQuotasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
