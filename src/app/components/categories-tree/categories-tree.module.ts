import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriesTreeComponent } from './categories-tree.component';

import { MatButtonModule, MatIconModule, MatTreeModule } from '@angular/material';
import {CategoriesTreeContainer} from '@app/components/categories-tree/categories-tree.container';

@NgModule({
  declarations: [
    CategoriesTreeComponent,
    CategoriesTreeContainer
  ],
  imports: [
    CommonModule,
    MatTreeModule,
    MatIconModule,
    MatButtonModule
  ],
  exports: [
    CategoriesTreeComponent,
    CategoriesTreeContainer
  ]
})
export class CategoriesTreeModule { }
