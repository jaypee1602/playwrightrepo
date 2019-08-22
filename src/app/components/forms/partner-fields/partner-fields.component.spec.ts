import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PartnerFieldsComponent} from './partner-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material';

describe('PartnerFieldsComponent', () => {
  let component: PartnerFieldsComponent;
  let fixture: ComponentFixture<PartnerFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PartnerFieldsComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PartnerFieldsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
