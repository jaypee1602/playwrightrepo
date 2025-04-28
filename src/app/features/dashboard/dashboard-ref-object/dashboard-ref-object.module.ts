import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { StructureWidgetModule } from '@app/shared/components/structure-widget/structure-widget.module';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { SharedModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIButtonComponent, TealUIErrorComponent, TealUISkeletonComponent } from '@teal-ui';
import { DndModule } from 'ngx-drag-drop';
import { DashboardGeneralModule } from '../dashboard-general/dashboard-general.module';
import { AddWidgetDialogComponent } from './add-widget-dialog/add-widget-dialog.component';
import { EmptyWidgetComponent } from './common/empty-widget/empty-widget.component';
import { DashboardRefObjectDataService } from './dashboard-ref-object-data.service';
import { DashboardRefObjectComponent } from './dashboard-ref-object.component';
import { DashboardRefObjectService } from './dashboard-ref-object.service';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    TranslateModule,
    PipesModule,
    CardViewModule,
    DashboardGeneralModule,
    DndModule,
    StructureWidgetModule,
    TealUISkeletonComponent,
    TealUIErrorComponent,
    TealUIButtonComponent,
    MatProgressSpinnerModule,
    MatDialogModule,
    EmptyWidgetComponent,
  ],
  declarations: [AddWidgetDialogComponent],
  exports: [],
  providers: [DashboardRefObjectService, DashboardRefObjectDataService],
})
export class DashboardRefObjectModule {}
