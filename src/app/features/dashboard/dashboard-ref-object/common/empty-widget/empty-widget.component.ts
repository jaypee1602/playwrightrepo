import { AsyncPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DashboardService } from '@app/features/dashboard/dashboard.service';
import { SharedModule } from '@app/shared/shared.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import {
  TealUIButtonComponent,
  TealUIButtonGroupComponent,
  TealUIErrorComponent,
  TealUISkeletonComponent,
} from '@teal-ui';

export interface WidgetDataEmptyItem {
  name: string;
  value: number;
  additional?: string;
  currency?: string;
}

export interface WidgetEmptyData {
  total?: number | undefined;
  difference?: number | undefined;
  items: WidgetDataEmptyItem[];
}

export interface WidgetEmptyOptions {
  unitId: number;
}

// extends WidgetBase<WidgetEmptyData, WidgetEmptyOptions>

@UntilDestroy()
@Component({
  selector: 'do-empty-widget',
  templateUrl: './empty-widget.component.html',
  styleUrls: ['./empty-widget.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    AsyncPipe,
    MatProgressSpinnerModule,
    TealUIErrorComponent,
    TealUISkeletonComponent,
    TealUIButtonComponent,
    TealUIButtonGroupComponent,
    SharedModule,
  ],
})
export class EmptyWidgetComponent {
  constructor(protected service: DashboardService) {}

  addWidget() {
    this.service.addWidgets$.next(true);
  }
}
