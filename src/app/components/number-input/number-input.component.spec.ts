import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberInputComponent } from './number-input.component';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material';
import { FormsModule } from '@angular/forms';
import { CommaToDecimalDirective } from '@app/core/directives/comma-to-decimal.directive';

describe('NumberInputComponent', () => {
  let component: NumberInputComponent;
  let fixture: ComponentFixture<NumberInputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        NumberInputComponent,
        CommaToDecimalDirective
      ],
      imports: [
        CommonModule,
        MatInputModule,
        FormsModule
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NumberInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
