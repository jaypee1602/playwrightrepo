import { Observable } from 'rxjs';
import { TealUIModalMenuCallback } from './modal.service';

export interface TealUIModalContentComponent<Return = unknown> {
  canSubmit?: boolean | null | Observable<boolean | null> | undefined;
  submit?: () => Return | Promise<Return | undefined> | undefined;

  showEdit?: boolean | null | Observable<boolean | null> | undefined;
  canEdit?: boolean | null | Observable<boolean | null> | undefined;
  edit?: () => Return | Promise<Return | undefined> | undefined;
  stopEdit?: () => void | undefined;

  onMenuItemClick?: TealUIModalMenuCallback;
}
