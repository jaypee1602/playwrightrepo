import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PartnersGridComponent} from './partners-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';

describe('PartnersGridComponent', () => {
  let component: PartnersGridComponent;
  let fixture: ComponentFixture<PartnersGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PartnersGridComponent],
      imports: [
        MatTableModule,
        MatIconModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnersGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
