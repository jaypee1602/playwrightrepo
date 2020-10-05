import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BuhaReviewComponent} from './buha-review.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BuhaReviewGridComponent} from './buha-review-grid/buha-review-grid.component';
import {
  MatButtonModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatSortModule,
  MatDatepickerModule,
  MatNativeDateModule,
  MatSlideToggleModule,
  MatTableModule
} from '@angular/material';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PipesModule} from '@app/core/pipes/pipes.module';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {RouterModule} from '@angular/router';
import {BuhaReviewCategoriesTreeComponent} from './buha-review-categories-tree/buha-review-categories-tree.component';
import {TreeModule} from 'o-ngx-tree';
@NgModule({
  declarations: [
    BuhaReviewComponent,
    BuhaReviewGridComponent,
    BuhaReviewCategoriesTreeComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatSlideToggleModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    RefObjectSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    PipesModule,
    CardViewModule,
    TreeModule,
    DirectivesModule
  ],
  exports: [BuhaReviewComponent]
})
export class BuhaReviewModule {
}
