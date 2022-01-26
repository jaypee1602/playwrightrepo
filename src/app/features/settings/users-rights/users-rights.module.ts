import { NgModule } from '@angular/core';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { TagInputModule } from 'ngx-chips';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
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
    TagInputModule,
    UsersRolesModule,
    TealUIModule,
  ],
  exports: [UsersRightsComponent],
})
export class UsersRightsModule {}
