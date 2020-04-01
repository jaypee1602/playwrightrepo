import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {
  MatButtonModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatSortModule,
  MatTableModule,
  MatTabsModule
} from '@angular/material';
import {PartnersComponent} from './partners.component';
import {PartnersGridComponent} from './partners-grid/partners-grid.component';
import {UpsertPartnerComponent} from './upsert-partner/upsert-partner.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    PartnersComponent,
    PartnersGridComponent,
    UpsertPartnerComponent
  ],
  imports: [
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSortModule,
    MatRadioModule,
    CardViewModule,
    PartnerFieldsModule,
    MatTabsModule
  ],
  exports: [
    PartnersComponent
  ]
})
export class PartnersModule {
}
