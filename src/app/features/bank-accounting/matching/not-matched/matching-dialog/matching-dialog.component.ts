import { Component, Output, EventEmitter } from '@angular/core';
import { MATCHING_DIFFERENCE_I18N_NAME, MatchingDifferenceAction } from '@app/shared/constants';

@Component({
  selector: 'do-matching-dialog',
  templateUrl: './matching-dialog.component.html',
})
export class MatchingDialogComponent {
  @Output() saveDifferenceAction = new EventEmitter<MatchingDifferenceAction>();

  selectedAction: MatchingDifferenceAction;

  matchingDifferenceName = MATCHING_DIFFERENCE_I18N_NAME;

  differenceActions = [
    { id: MatchingDifferenceAction.PARTIAL_PAYMENT },
    { id: MatchingDifferenceAction.SKONTO },
    { id: MatchingDifferenceAction.DEFECTIVE_PERFORMANCE },
  ];

  selectAction(action: MatchingDifferenceAction): void {
    this.selectedAction = action;
  }

  onSave(): void {
    this.saveDifferenceAction.emit(this.selectedAction);
  }
}
