import { CategoriesTreeModule } from '../../../components/categories-tree/categories-tree.component.module';
import {NgModule} from '@angular/core';
import {BuhaReviewComponent} from './buha-review.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BuhaReviewGridComponent} from './buha-review-grid/buha-review-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    BuhaReviewComponent,
    BuhaReviewGridComponent
  ],
  imports: [
    RefObjectSelectModule,
    SharedModule,
    CardViewModule,
    CategoriesTreeModule
  ],
  exports: [BuhaReviewComponent]
})
export class BuhaReviewModule {
}
