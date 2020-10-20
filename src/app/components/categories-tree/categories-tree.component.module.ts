import { CategoriesTreeComponent } from './categories-tree.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeModule } from 'o-ngx-tree';

@NgModule({
  declarations: [CategoriesTreeComponent],
  imports: [
    CommonModule,
    TreeModule
  ],
  exports: [CategoriesTreeComponent]
})
export class CategoriesTreeModule { }
