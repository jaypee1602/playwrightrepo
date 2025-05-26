import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ModalRouteComponent } from '@teal-ui';
import { FinancialAssetAddModalComponent } from './financial-asset-add/financial-asset-add.component';
import { FinancialAssetAddComponentResolver } from './financial-asset-add/financial-asset-add.resolver';
import { FinancialAssetComponentResolver } from './financial-asset/financial-asset.resolver';
import { FinancialAssetsComponent } from './financial-assets.component';
import { FinancialAssetModalComponent } from './financial-asset/financial-asset.view';

const routes: Routes = [
  {
    path: '',
    component: FinancialAssetsComponent,
    data: {
      titleKey: 'navigation.finAssets'
    },
    children: [
      {
        path: 'add',
        component: ModalRouteComponent,
        data: {
          component: FinancialAssetAddModalComponent,
          titleKey: 'navigation.finAssets',
        },
        resolve: {
          modalData: FinancialAssetAddComponentResolver
        }
      },
      {
        path: ':id',
        component: ModalRouteComponent,
        data: {
          component: FinancialAssetModalComponent,
          titleKey: 'navigation.finAssets',
        },
        resolve: {
          modalData: FinancialAssetComponentResolver
        },
      }
    ]
  },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ],
})
export class FinancialAssetsRoutingModule { }
