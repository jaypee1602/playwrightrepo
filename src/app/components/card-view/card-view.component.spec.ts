import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CardViewComponent} from './card-view.component';
import {MatCardModule} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';

describe('CardViewComponent', () => {
  let component: CardViewComponent;
  let fixture: ComponentFixture<CardViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CardViewComponent],
      imports: [
        MatCardModule,
        ButtonModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CardViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
