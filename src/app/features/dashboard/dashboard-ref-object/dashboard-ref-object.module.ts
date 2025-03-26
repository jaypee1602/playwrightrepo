import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { StructureWidgetModule } from '@app/shared/components/structure-widget/structure-widget.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIButtonComponent, TealUIErrorComponent, TealUISkeletonComponent } from '@teal-ui';
import { DndModule } from 'ngx-drag-drop';
import { DashboardGeneralModule } from '../dashboard-general/dashboard-general.module';
import { DashboardRefObjectService } from './dashboard-ref-object.service';
import { DashboardRefObjectComponent } from './dashboard-ref-object.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';
import { DashboardRefObjectDataService } from './dashboard-ref-object-data.service';
import { NgChartsModule } from 'ng2-charts';
import { MatDialogModule } from '@angular/material/dialog';
import { AddWidgetDialogComponent } from './add-widget-dialog/add-widget-dialog.component';
import { EmptyWidgetComponent } from './common/empty-widget/empty-widget.component';

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        TranslateModule,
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
    declarations: [
        DashboardRefObjectComponent,
        AddWidgetDialogComponent,
    ],
    exports: [
        DashboardRefObjectComponent
    ],
    providers: [
        DashboardRefObjectService,
        DashboardRefObjectDataService,
    ],

})
export class DashboardRefObjectModule { }
