import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { PartnerService } from '@app/shared/services/local';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PartnersSelectComponent } from './partners-select.component';
import { PartnersSelectContainerComponent } from './partners-select.container';

describe('PartnersSelectContainerComponent', () => {
  let fixture: ComponentFixture<PartnersSelectContainerComponent>;
  let instance: PartnersSelectContainerComponent;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PartnersSelectContainerComponent, PartnersSelectComponent],
      imports: [
        BrowserAnimationsModule,
        ApolloTestingModule,
        SharedTestModule.forRoot(),
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
      ],
      providers: [PartnerService, provideHttpClient(), provideHttpClientTesting()],
    });

    fixture = TestBed.createComponent(PartnersSelectContainerComponent);
    instance = fixture.componentInstance;
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
