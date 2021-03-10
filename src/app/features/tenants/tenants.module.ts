import {NgModule} from '@angular/core';
import {TenantsComponent} from './tenants.component';
import {TenantSelectModule} from '@app/components/tenant-select/tenant-select.module';
import {RouterModule} from '@angular/router';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    TenantsComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forRoot([], { relativeLinkResolution: 'legacy' }),
    TenantSelectModule
  ]
})
export class TenantsModule {
}
