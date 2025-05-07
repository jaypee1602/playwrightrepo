import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { CategoriesSelectComponent } from './categories-select.component';
import { CategoriesSelectContainerComponent } from './categories-select.container';

@NgModule({
  declarations: [CategoriesSelectComponent, CategoriesSelectContainerComponent],
  imports: [SharedModule],
  exports: [CategoriesSelectContainerComponent],
})
export class CategoriesSelectModule {}
