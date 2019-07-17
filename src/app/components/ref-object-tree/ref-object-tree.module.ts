import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RefObjectTreeComponent } from './ref-object-tree.component';
import { MatSelectModule } from '@angular/material';

@NgModule({
  declarations: [
    RefObjectTreeComponent
  ],
  imports: [
    CommonModule,
    MatSelectModule
  ],
  exports: [
    RefObjectTreeComponent
  ]
})
export class RefObjectTreeModule { }
