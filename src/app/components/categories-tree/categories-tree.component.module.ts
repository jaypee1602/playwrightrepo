import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeModule } from 'o-ngx-tree';
import { CategoriesTreeComponent } from './categories-tree.component';

@NgModule({
  declarations: [CategoriesTreeComponent],
  imports: [CommonModule, TreeModule],
  exports: [CategoriesTreeComponent],
})
export class CategoriesTreeModule {}
