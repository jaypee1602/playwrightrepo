import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { BuhaReviewGridComponent } from './buha-review-grid.component';

describe('BuhaReviewGridComponent', () => {
  let component: BuhaReviewGridComponent;
  let fixture: ComponentFixture<BuhaReviewGridComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
        declarations: [BuhaReviewGridComponent],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(BuhaReviewGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
