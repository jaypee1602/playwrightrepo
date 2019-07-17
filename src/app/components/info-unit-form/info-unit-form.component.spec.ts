import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitFormComponent } from './info-unit-form.component';

describe('InfoUnitFormComponent', () => {
  let component: InfoUnitFormComponent;
  let fixture: ComponentFixture<InfoUnitFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InfoUnitFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InfoUnitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
