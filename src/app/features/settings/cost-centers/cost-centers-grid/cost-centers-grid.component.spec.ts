import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {CostCentersGridComponent} from './cost-centers-grid.component';
import {MatIconModule} from '@angular/material/icon';
import {MatTableModule} from '@angular/material/table';

describe('CostCentersGridComponent', () => {
  let component: CostCentersGridComponent;
  let fixture: ComponentFixture<CostCentersGridComponent>;

  beforeEach(waitForAsync(() => {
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
