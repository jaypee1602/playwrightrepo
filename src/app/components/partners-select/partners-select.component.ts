import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { Partner } from '@app/core/models';
import { FilterSelectNames } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartnersSelectComponent {
  _selectedId: string;

  _partners: Partner[] = [];

  filterSelectNames = FilterSelectNames;

  @Input() set partners(partners: Partner[]) {
    this._partners = partners;
    if (partners) {
      this._partners.sort((a, b) => a.company.localeCompare(b.company));
    }
  }

  @Input() set selectedId(selectedId: string) {
    this._selectedId = null;
    this.changeDetectorRef.detectChanges();
    setTimeout(() => {
      if (selectedId) {
        this._selectedId = selectedId;
        this.onSelectPartner(this._selectedId);
      }
    });
  }

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.partner) {
          this.select.open();
          this.changeDetectorRef.detectChanges();
        }
      });
    }
  }

  @Input() isLoading: boolean;

  @Input() isEmptyValue: boolean;

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() formGroup: FormGroup;

  @Output() selectPartner = new EventEmitter<Partner | Partner[]>();

  @ViewChild('select') select;

  constructor(private changeDetectorRef: ChangeDetectorRef) {}

  onSelectPartner(partnerId) {
    if (partnerId) {
      const selectedPartner = this.getSelectedPartner(partnerId);
      this.selectPartner.emit(selectedPartner);
    }
  }

  getSelectedPartner(partnerId) {
    if (this.multiple) {
      return this._partners.filter((item) => partnerId.includes(item.id));
    }
    return this._partners.find((partner) => partner.id === partnerId);
  }
}
