import { ActionItem } from '../models/actionItems.model';

export const STORED_BANK_UPDATE_WIZARD_DATA = 'bank_update_wizard_data';
export const STORED_BANK_UPDATE_WIZARD_PROCESSING = 'bank_update_wizard_processing';
export const STORED_BANK_UPDATE_WIZARD_OPEN_STATE = 'bank_update_wizard_open_state';
export const STORED_BANK_UPDATE_WIZARD_ACTION_ITEM = 'bank_update_wizard_action_item';

export interface BankWizardData {
  [STORED_BANK_UPDATE_WIZARD_PROCESSING]: boolean;
  [STORED_BANK_UPDATE_WIZARD_OPEN_STATE]: boolean;
  [STORED_BANK_UPDATE_WIZARD_ACTION_ITEM]: ActionItem;
}
