import { NgModule } from '@angular/core';
import { TenantSelectModule } from '@app/shared/components/tenant-select/tenant-select.module';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { TenantsComponent } from './tenants.component';

@NgModule({
  declarations: [TenantsComponent],
  imports: [
    SharedModule,
    RouterModule.forRoot([], { relativeLinkResolution: 'legacy' }),
    TenantSelectModule,
    TealUIModule,
  ],
})
export class TenantsModule {}
