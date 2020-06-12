import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BuhaReviewGridComponent} from './buha-review-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';
import { PipesModule } from '@app/core/pipes/pipes.module';

describe('BuhaReviewGridComponent', () => {
  let component: BuhaReviewGridComponent;
  let fixture: ComponentFixture<BuhaReviewGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        MatTableModule,
        PipesModule,
        MatIconModule
      ],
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
