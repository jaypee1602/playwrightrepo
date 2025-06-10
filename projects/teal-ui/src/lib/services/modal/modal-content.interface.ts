import { TealUIModalMenuCallback, TealUIModalMenuItem } from '@teal-ui';
import { Observable } from 'rxjs';

export interface TealUIModalContentComponent<Return = unknown> {
  canSubmit?: boolean | null | Observable<boolean | null> | undefined;
  submit?: () => Return | Promise<Return | undefined> | undefined;

  showEdit?: boolean | null | Observable<boolean | null> | undefined;
  canEdit?: boolean | null | Observable<boolean | null> | undefined;
  edit?: () => Return | Promise<Return | undefined> | undefined;
  stopEdit?: () => void | undefined;

  onMenuItemClick?: TealUIModalMenuCallback;
}
