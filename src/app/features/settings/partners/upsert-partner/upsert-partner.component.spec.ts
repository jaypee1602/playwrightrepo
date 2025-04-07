import { TranslateModule } from '@ngx-translate/core';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { TealUIModule } from '@teal-ui';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { UpsertPartnerComponent } from './upsert-partner.component';
import { ApolloTestingModule } from 'apollo-angular/testing';

describe('UpsertPartnerComponent', () => {
  const createComponent = createComponentFactory({
    component: UpsertPartnerComponent,
    declarations: [UpsertPartnerComponent],
    imports: [
      BrowserAnimationsModule,
      ReactiveFormsModule,
      FormsModule,
      MatRadioModule,
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      PartnerFieldsModule,
      TealUIModule,
      ApolloTestingModule,
    ],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  let spectator: Spectator<UpsertPartnerComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
