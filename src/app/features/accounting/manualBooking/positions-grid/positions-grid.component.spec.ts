import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PositionsGridComponent } from './positions-grid.component';
import { MatIconModule, MatTableModule } from '@angular/material';

describe('PositionsGridComponent', () => {
  let component: PositionsGridComponent;
  let fixture: ComponentFixture<PositionsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PositionsGridComponent],
      imports: [
        MatTableModule,
        MatIconModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PositionsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
