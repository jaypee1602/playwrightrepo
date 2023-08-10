import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/shared/components/status-select/status-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { InfoUnitGridComponent } from './info-unit-grid.component';

@NgModule({
  declarations: [InfoUnitGridComponent],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PartnersSelectModule,
    UsersSelectModule,
    StatusSelectModule,
  ],
  exports: [InfoUnitGridComponent],
})
export class InfoUnitGridModule {}
