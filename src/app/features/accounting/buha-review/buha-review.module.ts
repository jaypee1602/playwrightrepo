import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {CategoriesTreeModule} from '@app/components/categories-tree/categories-tree.component.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BuhaReviewComponent} from './buha-review.component';
import {BuhaReviewGridComponent} from './buha-review-grid/buha-review-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';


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
