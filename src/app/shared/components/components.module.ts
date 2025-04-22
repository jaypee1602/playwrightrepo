import { TranslateModule } from '@ngx-translate/core';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoaderComponent } from '@app/shared/components/loader/loader.component';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { TealUIModule, TealUIButtonComponent } from '@teal-ui';
import { MatExpansionModule } from '@angular/material/expansion';
import { NgChartsModule } from 'ng2-charts';
import { MatPaginatorModule } from '@angular/material/paginator';
import { PartnersSelectV2Component } from '@app/shared/components/partners-select-v2/partners-select-v2.component';
import { MatSelect } from '@angular/material/select';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { RequestNotificationComponent } from './notifications/request-notification/request-notification.component';
import { WidgetNotificationComponent } from './notifications/widget-notification/widget-notification.component';

import { ButtonComponent } from './button/button.component';
import { AccountsSelectComponent } from './accounts-select/accounts-select.component';
import { YearSliderComponent } from './year-slider/year-slider.component';
import { MatchingTransactionsGridComponent } from './matching-transactions-grid/matching-transactions-grid.component';
import { SummaryDialogComponent } from './summary-dialog/summary-dialog.component';
import { FilePreviewComponent } from './file-preview/file-preview.component';
import { DocumentActivitiesComponent } from './document-activities/document-activities.component';
import { DashboardChartWidgetComponent } from './dashboard-chart-widget/dashboard-chart-widget.component';
import { TooltipComponent } from './tooltip/tooltip.component';
import { MessagesComponent } from './messages/messages.component';
import { GraphqlPaginatorComponent } from './graphql-paginator/graphql-paginator.component';
import { FileXmlPreviewComponent } from '@app/shared/components/file-xml-preview/file-xml-preview.component';

const COMPONENTS_TO_EXPORT = [
  ConfirmDialogComponent,
  ButtonComponent,
  WidgetNotificationComponent,
  RequestNotificationComponent,
  AccountsSelectComponent,
  LoaderComponent,
  YearSliderComponent,
  MatchingTransactionsGridComponent,
  SummaryDialogComponent,
  FilePreviewComponent,
  DocumentActivitiesComponent,
  DashboardChartWidgetComponent,
  MessagesComponent,
  GraphqlPaginatorComponent,
  PartnersSelectV2Component,
];

@NgModule({
  declarations: [TooltipComponent, ...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [
    CommonModule,
    FormsModule,
    NgChartsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatIconModule,
    TranslateModule,
    MatProgressSpinnerModule,
    ScrollingModule,
    MatTableModule,
    MatSortModule,
    PipesModule,
    MatExpansionModule,
    MatPaginatorModule,
    MatSelect,
    TealUIModule,
    TealUIButtonComponent,
    FileXmlPreviewComponent,
    NgOptimizedImage,
  ],
})
export class ComponentsModule {}
