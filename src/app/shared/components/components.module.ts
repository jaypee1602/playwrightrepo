import { TranslateModule } from '@ngx-translate/core';
import { AccountsSelectComponent } from './accounts-select/accounts-select.component';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GenericTypeAheadSelectComponent } from './type-ahead-select/type-ahead-select.component';
import { ButtonComponent } from './button/button.component';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule, MatDialogModule, MatTooltipModule, MatIconModule, MatAutocompleteModule } from '@angular/material';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import {RequestNotificationComponent} from './notifications/request-notification/request-notification.component';
import {WidgetNotificationComponent} from './notifications/widget-notification/widget-notification.component';

import {MatProgressBarModule} from '@angular/material';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

const COMPONENTS_TO_EXPORT = [
  ConfirmDialogComponent,
  ButtonComponent,
  WidgetNotificationComponent,
  RequestNotificationComponent,
  GenericTypeAheadSelectComponent,
  AccountsSelectComponent
];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  entryComponents: [WidgetNotificationComponent, RequestNotificationComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatIconModule,
    TranslateModule.forRoot(),
    MatProgressSpinnerModule,
  ],
})
export class ComponentsModule {}
