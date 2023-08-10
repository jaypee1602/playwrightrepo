export enum MatchingDifferenceAction {
  PARTIAL_PAYMENT = 'PARTIAL_PAYMENT',
  SKONTO = 'SKONTO',
  DEFECTIVE_PERFORMANCE = 'DEFECTIVE_PERFORMANCE',
}

export const MATCHING_DIFFERENCE_I18N_NAME = {
  [MatchingDifferenceAction.PARTIAL_PAYMENT]: 'views.matching.diffAction.partialPayment',
  [MatchingDifferenceAction.SKONTO]: 'views.matching.diffAction.discount',
  [MatchingDifferenceAction.DEFECTIVE_PERFORMANCE]: 'views.matching.diffAction.defectivePerformance',
};
