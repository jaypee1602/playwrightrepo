import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { CategoriesTreeComponent } from './categories-tree.component';

@NgModule({
  declarations: [CategoriesTreeComponent],
  imports: [CommonModule, MatTreeModule, MatIconModule, MatTreeModule],
  exports: [CategoriesTreeComponent],
})
export class CategoriesTreeModule { }
