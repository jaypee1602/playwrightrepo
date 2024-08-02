import { TranslateModule } from '@ngx-translate/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { provideMockStore } from '@ngrx/store/testing';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';

import { JournalEntryEditableModule } from './journal-entry-editable.module';

describe('JournalEntryEditableComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntryEditableComponent,
    imports: [JournalEntryEditableModule, TranslateModule.forRoot(), ApolloTestingModule],
    providers: [provideMockStore(), provideHttpClient(), provideHttpClientTesting()],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntryEditableComponent>;

  beforeEach(() => {
    spectator = createComponent({});
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
