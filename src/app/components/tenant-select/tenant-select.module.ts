import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TenantSelectComponent} from './tenant-select.component';
import {SharedModule} from '@app/shared/shared.module';

@NgModule({
  declarations: [
    TenantSelectComponent
  ],
  imports: [
    CommonModule,
    SharedModule
  ],
  exports: [
    TenantSelectComponent
  ]
})
export class TenantSelectModule { }
