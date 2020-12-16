import {NgModule} from '@angular/core';
import {TenantsComponent} from './tenants.component';
import {CommonModule} from '@angular/common';
import {TenantSelectModule} from '@app/components/tenant-select/tenant-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {RouterModule} from '@angular/router';


@NgModule({
  declarations: [
    TenantsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forRoot([]),
    ButtonModule,
    TenantSelectModule
  ]
})
export class TenantsModule {
}
