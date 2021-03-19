import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { TenantSelectComponent } from './tenant-select.component';

@NgModule({
  declarations: [TenantSelectComponent],
  imports: [CommonModule, SharedModule],
  exports: [TenantSelectComponent],
})
export class TenantSelectModule {}
