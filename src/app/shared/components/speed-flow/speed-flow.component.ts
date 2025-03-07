import { Component, Inject, ViewEncapsulation } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';

import { InfoUnitFilePreviewModule } from '@app/shared/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { InformationUnit } from '@app/shared/models';
import { SpeedFlowStepsComponent } from '@app/shared/components/speed-flow/speed-flow-steps/speed-flow-steps.component';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  templateUrl: './speed-flow.component.html',
  styleUrls: ['./speed-flow.component.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [InfoUnitFilePreviewModule, SpeedFlowStepsComponent, MatDialogTitle, TranslateModule],
})
export class SpeedFlowComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      selectedUnit: InformationUnit;
    },
    private dialogRef: MatDialogRef<SpeedFlowComponent>,
  ) {}

  isEditable = false;

  close() {
    this.dialogRef.close();
  }
}
