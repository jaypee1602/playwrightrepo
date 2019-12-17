import { async, TestBed } from '@angular/core/testing';

import { NumberInputComponent } from './number-input.component';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material';
import { FormsModule } from '@angular/forms';
import { CommaToDecimalDirective } from '@app/core/directives/comma-to-decimal.directive';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

describe('NumberInputComponent', () => {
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
  const createComponent = createComponentFactory({
    component: NumberInputComponent,
    imports: [
      CommonModule,
      MatInputModule,
      FormsModule
    ],
  });

  let spectator: Spectator<NumberInputComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot with inputs', async () => {
    spectator.setInput('value', 555);
    spectator.setInput('placeholder', 'test placeholder');
    spectator.setInput('disabled', false);
    spectator.setInput('decimal', true);
    expect(spectator.fixture).toMatchSnapshot();
  });
});
