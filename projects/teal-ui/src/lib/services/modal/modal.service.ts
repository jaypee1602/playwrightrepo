import { inject, Injectable, Type } from '@angular/core';
import { TealUIModalContentComponent } from './modal-content.interface';
import { TealUIModalHostService } from './modal-host.service';
import { ModalVarianceProps } from './modal.variance';

export interface TealUIModalMenuItem {
  id: string;
  label: string;
  icon?: string;
}

export const TealUIModalMenuItemEditKey = 'edit';
export const TealUIModalMenuItemCallback = 'close';

export type TealUIModalMenu = TealUIModalMenuItem[];
export type TealUIModalMenuCallback = (
  item: TealUIModalMenuItem,
) => Promise<void> | Promise<typeof TealUIModalMenuItemCallback>;

export interface TealUIModalOptions<Data> {
  data?: Data;
  title: string;
  icon?: string;
  description?: string;
  cancelLabel?: string;
  closeLabel?: string;
  submitLabel?: string;
  editLabel?: string;
  panelClass?: string | string[];
  hasBackdrop?: boolean;
  backdropClass?: string | string[];
  size?: ModalVarianceProps['size'];
  color?: ModalVarianceProps['color'];
  width?: string;
  hideCloseButton?: boolean;
  disableClose?: boolean;
  edit?: boolean;
  menu?: TealUIModalMenu;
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

  close(): void {
    this.host.closeModal();
  }
}
export { TealUIModalContentComponent };
