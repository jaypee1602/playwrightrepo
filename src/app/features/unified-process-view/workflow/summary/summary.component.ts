import { Component, Input } from '@angular/core';
import { InformationUnit, WorkflowStep } from '@app/shared/models';

@Component({
  selector: 'do-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss'],
})
export class SummaryComponent {
  readonly workflowStep = WorkflowStep;

  @Input() infoUnit: InformationUnit;

  @Input() isImportantDocument: boolean;

  @Input() isRefObjectTypePerson: boolean;

  @Input() isContract: boolean;

  @Input() step: WorkflowStep;
}
