import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { MappingSelectComponent } from './mapping-select.component';

@NgModule({
  declarations: [MappingSelectComponent],
  imports: [CommonModule, SharedModule],
  exports: [MappingSelectComponent],
})
export class MappingSelectModule {}
