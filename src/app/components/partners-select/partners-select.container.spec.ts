import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { PartnerService } from '@app/core/services';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { PartnersSelectComponent } from './partners-select.component';
import { PartnersSelectContainer } from './partners-select.container';

describe('PartnersSelectContainer', () => {
  let fixture: ComponentFixture<PartnersSelectContainer>;
  let instance: PartnersSelectContainer;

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
        providers: [PartnerService],
      });

      fixture = TestBed.createComponent(PartnersSelectContainer);
      instance = fixture.componentInstance;
    }),
  );

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
