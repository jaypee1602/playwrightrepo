import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CostCentersGridComponent} from './cost-centers-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';

describe('CostCentersGridComponent', () => {
  let component: CostCentersGridComponent;
  let fixture: ComponentFixture<CostCentersGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        MatTableModule,
        MatIconModule
      ],
      declarations: [CostCentersGridComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CostCentersGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
