import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {GuvComponent} from './guv.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('GuvComponent', () => {
  let component: GuvComponent;
  let fixture: ComponentFixture<GuvComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GuvComponent],
      imports: [
        CardViewModule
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
