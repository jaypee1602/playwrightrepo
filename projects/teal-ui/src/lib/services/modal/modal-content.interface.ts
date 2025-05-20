import { Observable } from 'rxjs';

export interface TealUIModalContentComponent<Return = unknown> {
  canSubmit?: boolean | null | Observable<boolean | null> | undefined;
  submit?: () => Return | Promise<Return | undefined> | undefined;
}
