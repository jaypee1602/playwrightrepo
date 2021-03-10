import { getUsersAll, getUsersIsLoading } from '@app/core/entities';
import { ComponentsModule } from './components/components.module';
import { DirectivesModule } from './directives/directives.module';
import { PipesModule } from './pipes/pipes.module';
import { OverlayModule } from '@angular/cdk/overlay';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';

import {
  TranslateModule,
  TranslateService,
  TranslateStore,
  TranslateCompiler,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateParser,
  MissingTranslationHandler,
  USE_DEFAULT_LANG,
  USE_STORE,
  USE_EXTEND,
  DEFAULT_LANGUAGE,
 } from '@ngx-translate/core';

import { LanguageService } from './services/language/language.service';
import { ConfirmDialogService } from './services/confirm-dialog/confirm-dialog.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatMenuModule } from '@angular/material/menu';
import { LayoutModule } from '@angular/cdk/layout';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

// deps for tests
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {APP_BASE_HREF} from '@angular/common';
import {provideMockStore} from '@ngrx/store/testing';


const MODULES_TO_EXPORT = [
  CommonModule,
  FormsModule,
  HttpClientModule,
  ReactiveFormsModule,
  MatCardModule,
  MatButtonModule,
  MatInputModule,
  MatFormFieldModule,
  MatToolbarModule,
  OverlayModule,
  MatSelectModule,
  MatDialogModule,
  MatSliderModule,
  MatRadioModule,
  MatProgressSpinnerModule,
  MatTabsModule,
  MatTableModule,
  MatListModule,
  MatSortModule,
  MatPaginatorModule,
  MatButtonToggleModule,
  MatTooltipModule,
  MatProgressBarModule,
  MatDatepickerModule,
  MatMomentDateModule,
  MatSnackBarModule,
  MatSlideToggleModule,
  MatMenuModule,
  MatCheckboxModule,
  LayoutModule,
  MatChipsModule,
  MatIconModule,
  MatExpansionModule,
  PipesModule,
  DirectivesModule,
  ComponentsModule,
];

@NgModule({
  declarations: [],
  imports: [
    ...MODULES_TO_EXPORT,
    TranslateModule,
    RouterModule,
  ],
  exports: [
    ...MODULES_TO_EXPORT,
    TranslateModule,
    RouterModule,
  ],
})
export class SharedModule {

  constructor() {}

  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,
      providers: [
        LanguageService,
        ConfirmDialogService
      ],
    };
  }
}

@NgModule({
  declarations: [],
  imports: [
    ...MODULES_TO_EXPORT,
    RouterModule.forRoot([], { relativeLinkResolution: 'legacy' }),
    TranslateModule.forRoot(),
    StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
    BrowserAnimationsModule,
  ],
  exports: [
    ...MODULES_TO_EXPORT,
    StoreModule,
    BrowserAnimationsModule,
    TranslateModule,
    RouterModule
  ],
})
export class SharedTestModule {

  constructor() {}

  static forRoot(): ModuleWithProviders<SharedTestModule> {
    return {
      ngModule: SharedTestModule,
      providers: [
        LanguageService,
        TranslateService,
        TranslateStore,
        ConfirmDialogService,
        { provide: TranslateLoader, useValue: new TranslateFakeLoader() },
        { provide: TranslateCompiler, useValue: TranslateCompiler },
        { provide: TranslateParser, useValue: TranslateParser },
        { provide: MissingTranslationHandler, useValue: MissingTranslationHandler },
        { provide: USE_DEFAULT_LANG, useValue: () => {} },
        { provide: USE_STORE, useValue: () => {} },
        { provide: USE_EXTEND, useValue: () => {} },
        { provide: DEFAULT_LANGUAGE, useValue: () => 'de' },
        { provide: APP_BASE_HREF, useValue : '/' },
        provideMockStore({
          selectors: [
            {selector: getUsersAll, value: []},
            {selector: getUsersIsLoading, value: false},
          ],
        }),
      ],
    };
  }
}
