import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { CategoriesTreeModule } from '@app/shared/components/categories-tree/categories-tree.module';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { BuhaReviewComponent } from './buha-review.component';
import { BuhaReviewGridComponent } from './buha-review-grid/buha-review-grid.component';

@NgModule({
  declarations: [BuhaReviewComponent, BuhaReviewGridComponent],
  imports: [RefObjectSelectModule, SharedModule, CardViewModule, CategoriesTreeModule],
  exports: [BuhaReviewComponent],
})
export class BuhaReviewModule {}
