import { waitForAsync, TestBed } from '@angular/core/testing';

import { NumberInputComponent } from './number-input.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';


describe('NumberInputComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        NumberInputComponent
      ],
      imports: [
        SharedTestModule.forRoot()
      ]
    })
    .compileComponents();
  }));
  const createComponent = createComponentFactory({
    component: NumberInputComponent,
    imports: [
      SharedTestModule.forRoot()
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
