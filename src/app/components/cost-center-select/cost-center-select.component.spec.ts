import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CostCenterSelectComponent} from './cost-center-select.component';
import {MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

describe('CostCenterSelectComponent', () => {
  let component: CostCenterSelectComponent;
  let fixture: ComponentFixture<CostCenterSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CostCenterSelectComponent],
      imports: [
        ReactiveFormsModule,
        MatSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CostCenterSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
