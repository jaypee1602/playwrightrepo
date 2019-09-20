import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GuvComponent } from './guv.component';
import {MatCardModule} from '@angular/material';

describe('GuvComponent', () => {
  let component: GuvComponent;
  let fixture: ComponentFixture<GuvComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GuvComponent ],
      imports: [
        MatCardModule
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
