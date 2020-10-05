import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BuhaReviewCategoriesTreeComponent } from './buha-review-categories-tree.component';
import {TreeModule} from 'o-ngx-tree';

describe('BuhaReviewCategoriesTreeComponent', () => {
  let component: BuhaReviewCategoriesTreeComponent;
  let fixture: ComponentFixture<BuhaReviewCategoriesTreeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BuhaReviewCategoriesTreeComponent ],
      imports: [TreeModule]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BuhaReviewCategoriesTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
