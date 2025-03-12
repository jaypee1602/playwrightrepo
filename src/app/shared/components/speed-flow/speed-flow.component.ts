import { Component, Inject, ViewChild, ViewEncapsulation } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';

import { InfoUnitFilePreviewModule } from '@app/shared/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { InformationUnit, InfoUnitStatusString } from '@app/shared/models';
import { SpeedFlowStepsComponent } from '@app/shared/components/speed-flow/speed-flow-steps/speed-flow-steps.component';
import { TranslateModule } from '@ngx-translate/core';
import { InfoUnitFacadeService } from '@app/shared/services/facade';

@UntilDestroy()
@Component({
  templateUrl: './speed-flow.component.html',
  styleUrls: ['./speed-flow.component.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [InfoUnitFilePreviewModule, SpeedFlowStepsComponent, MatDialogTitle, TranslateModule],
})
export class SpeedFlowComponent {
  @ViewChild('speedFlorSteps') speedFlorSteps: SpeedFlowStepsComponent;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      selectedUnit: InformationUnit;
    },
    private dialogRef: MatDialogRef<SpeedFlowComponent>,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {}

  isEditable = false;

  close() {
    this.dialogRef.close();
  }

  toExpertMode() {
    this.close();
    this.infoUnitFacadeService.navigateToUPVPageWithIntoUnitId(
      InfoUnitStatusString.UPLOADED,
      InfoUnitStatusString.SERVICE_VALIDATED,
      this.data.selectedUnit.id,
      10,
      this.speedFlorSteps.getStepNumber(),
    );
  }
}
