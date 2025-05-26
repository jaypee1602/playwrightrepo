import { inject, Injectable, Type } from '@angular/core';
import { TealUIModalContentComponent } from './modal-content.interface';
import { TealUIModalHostService } from './modal-host.service';
import { ModalVarianceProps } from './modal.variance';

export interface TealUIModalOptions<Data> {
  data?: Data;
  title: string;
  description?: string;
  closeLabel?: string;
  submitLabel?: string;
  editLabel?: string;
  panelClass?: string | string[];
  hasBackdrop?: boolean;
  backdropClass?: string | string[];
  size?: ModalVarianceProps['size'];
  color?: ModalVarianceProps['color'];
  hideCloseButton?: boolean;
  disableClose?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TealUIModalService {
  private host = inject(TealUIModalHostService);

  open<Data, Return>(
    component: Type<TealUIModalContentComponent<Return>>,
    options: TealUIModalOptions<Data>,
  ): Promise<Return> {
    return this.host.openModal(component, options);
  }
}
export { TealUIModalContentComponent };
