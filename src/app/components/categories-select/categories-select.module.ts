import { TranslateModule } from '@ngx-translate/core';
import {NgModule} from '@angular/core';
import {CategoriesSelectComponent} from './categories-select.component';
import {CategoriesSelectContainer} from './categories-select.container';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    CategoriesSelectComponent,
    CategoriesSelectContainer
  ],
  imports: [
    SharedModule.forRoot()
  ],
  exports: [
    CategoriesSelectContainer
  ]
})
export class CategoriesSelectModule {
}
