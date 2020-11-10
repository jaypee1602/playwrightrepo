import {NgModule} from '@angular/core';
import {InfoUnitGridComponent} from './info-unit-grid.component';
import {ButtonModule} from '@app/components/button/button.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitGridComponent
  ],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PartnersSelectModule,
    UsersSelectModule,
    StatusSelectModule,
    ButtonModule
  ],
  exports: [
    InfoUnitGridComponent
  ]
})
export class InfoUnitGridModule {
}
