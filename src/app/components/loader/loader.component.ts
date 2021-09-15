import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-loader',
  templateUrl: './loader.component.html',
})
export class LoaderComponent {
  isLoading = false;

  @Input() set selectors(selectorsArray: Observable<unknown>[]) {
    if (selectorsArray) {
      combineLatest([...selectorsArray])
        .pipe(untilDestroyed(this))
        .subscribe((args) => {
          this.isLoading = args.some((item) => !!item);
          this.changeRef.detectChanges();
        });
    }
  }

  constructor(private changeRef: ChangeDetectorRef) {}
}
