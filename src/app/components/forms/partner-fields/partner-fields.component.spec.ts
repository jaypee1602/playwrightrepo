import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PartnerFieldsComponent} from './partner-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatIconModule, MatInputModule, MatSelectModule, MatTooltipModule} from '@angular/material';

describe('PartnerFieldsComponent', () => {
  let component: PartnerFieldsComponent;
  let fixture: ComponentFixture<PartnerFieldsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PartnerFieldsComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        MatTooltipModule,
        MatIconModule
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
