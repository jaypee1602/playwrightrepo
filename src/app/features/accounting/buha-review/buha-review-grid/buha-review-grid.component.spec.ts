import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BuhaReviewGridComponent} from './buha-review-grid.component';
import { SharedTestModule } from '@app/shared/shared.module';


describe('BuhaReviewGridComponent', () => {
  let component: BuhaReviewGridComponent;
  let fixture: ComponentFixture<BuhaReviewGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot()],
      declarations: [BuhaReviewGridComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BuhaReviewGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
