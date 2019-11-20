import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {LiquidityComponent} from './liquidity.component';
import {CommonModule} from '@angular/common';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('LiquidityComponent', () => {
  let component: LiquidityComponent;
  let fixture: ComponentFixture<LiquidityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [LiquidityComponent],
      imports: [
        CommonModule,
        CardViewModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LiquidityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
