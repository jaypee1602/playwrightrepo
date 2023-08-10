import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { CategoriesSelectComponent } from './categories-select.component';
import { CategoriesSelectContainer } from './categories-select.container';

@NgModule({
  declarations: [CategoriesSelectComponent, CategoriesSelectContainer],
  imports: [SharedModule],
  exports: [CategoriesSelectContainer],
})
export class CategoriesSelectModule {}
