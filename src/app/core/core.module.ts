import { MatPaginatorIntl } from '@angular/material/paginator';
import {
  TranslateModule,
  TranslateLoader,
  TranslateService,
} from '@ngx-translate/core';
import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { EffectsModule } from '@ngrx/effects';
import { HttpClientModule } from '@angular/common/http';
import { CustomTranslateLoader } from '../i18n/custom-translate-loader';
import { PaginatorI18n } from '../i18n/paginator-i18n';
import { environment } from '../../environments/environment';
import * as fromStore from './store';

let devtoolsModule = [
  StoreDevtoolsModule.instrument({
    maxAge: 25, // Retains last 25 states
    logOnly: environment.production, // Restrict extension to log-only mode
  }),
];
if (environment.production) {
  devtoolsModule = [];
}

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HttpClientModule,
    StoreModule.forRoot(fromStore.reducers, {
      metaReducers: fromStore.metaReducers,
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useClass: CustomTranslateLoader,
      },
    }),
    SharedModule.forRoot(),
    EffectsModule.forRoot(fromStore.effects),
    ...devtoolsModule,
  ],
  providers: [
    {
      provide: MatPaginatorIntl,
      deps: [TranslateService],
      useFactory: (translateService: TranslateService) =>
        new PaginatorI18n(translateService).getPaginatorIntl(),
    },
  ],
})
export class CoreModule {}
