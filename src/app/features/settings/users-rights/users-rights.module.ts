import { NgModule } from '@angular/core';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { UsersRolesModule } from './users-roles/users-roles.module';
import { UsersRightsComponent } from './users-rights.component';

@NgModule({
  declarations: [UsersRightsComponent],
  imports: [
    MatChipsModule,
    MatAutocompleteModule,
    SharedModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    UsersRolesModule,
    TealUIModule,
  ],
  exports: [UsersRightsComponent],
})
export class UsersRightsModule {}
