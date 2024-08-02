import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { DepotComponent } from '@app/features/bank-accounting/depot/depot.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: DepotComponent,
  },
];

@NgModule({
  declarations: [DepotComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
  exports: [DepotComponent],
})
export class DepotModule {}
