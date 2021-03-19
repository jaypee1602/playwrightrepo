import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { PartnerService } from '@app/core/services';
import { FormBuilder } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { PartnersSelectComponent } from './partners-select.component';
import { PartnersSelectContainer } from './partners-select.container';

describe('PartnersSelectContainer', () => {
  let fixture: ComponentFixture<PartnersSelectContainer>;
  let instance: PartnersSelectContainer;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [PartnersSelectContainer, PartnersSelectComponent],
        imports: [
          BrowserAnimationsModule,
          SharedTestModule.forRoot(),
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
        ],
        providers: [
          PartnerService,
          { provide: FormBuilder, useValue: formBuilder },
        ],
      });

      fixture = TestBed.createComponent(PartnersSelectContainer);
      instance = fixture.componentInstance;

      instance.formGroup = formBuilder.group({
        partnerId: [''],
      });
    }),
  );

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
