import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuthGuard} from '@app/core/guards/auth.guard';
import {SettingsRefObjectsContainer} from './refObjects/refObjects.container';
import {PartnersComponent} from './partners/partners.component';
import {PaymentsComponent} from './payments/payments.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'refobjects',
        component: SettingsRefObjectsContainer
      },
      {
        path: 'partners',
        component: PartnersComponent
      },
      {
        path: 'payments',
        component: PaymentsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule {
}
