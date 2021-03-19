import { Component, Input, OnInit } from '@angular/core';
import { combineLatest } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-loader',
  templateUrl: './loader.component.html',
})
export class LoaderComponent implements OnInit {
  isLoading = false;

  @Input() set selectors(selectorsArray) {
    if (selectorsArray) {
      combineLatest(selectorsArray)
        .pipe(untilDestroyed(this))
        .subscribe((args) => {
          this.isLoading = args.some((item) => !!item);
        });
    }
  }

  constructor() {}

  ngOnInit() {}
}
