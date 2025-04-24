import { Observable } from 'rxjs';

export interface TealUIModalContentComponent<Return = unknown> {
  canSubmit?: boolean | Observable<boolean> | undefined;
  submit?: () => Return | Promise<Return | undefined> | undefined;
}
