import { Component, EventEmitter, Input, Output } from '@angular/core';
import { debounceTime, Subject } from 'rxjs';
import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { TranslateModule } from '@ngx-translate/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatFormField } from '@angular/material/form-field';

@UntilDestroy()
@Component({
  selector: 'do-table-input-filter',
  templateUrl: './table-input-filter.component.html',
  styleUrls: ['./table-input-filter.component.scss'],
  standalone: true,
  imports: [CdkConnectedOverlay, TranslateModule, MatFormField],
})
export class TableInputFilterComponent {
  @Input() trigger: CdkOverlayOrigin;

  @Input() name: string;

  @Input() value: string;

  @Input() placeHolder: string;

  @Output() filterEvent = new EventEmitter<{ [key: string]: string }>();

  searchSubject: Subject<string> = new Subject();

  isOpen: boolean;

  constructor() {
    this.searchSubject.pipe(untilDestroyed(this), debounceTime(300)).subscribe((value) => {
      const obj = {};
      obj[this.name] = value;
      this.filterEvent.emit(obj);
    });
  }
}
