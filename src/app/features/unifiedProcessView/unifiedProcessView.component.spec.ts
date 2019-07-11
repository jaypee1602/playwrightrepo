import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UnifiedProcessViewComponent } from './unifiedProcessView.component';

describe('InboxComponent', () => {
  let component: UnifiedProcessViewComponent;
  let fixture: ComponentFixture<UnifiedProcessViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UnifiedProcessViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UnifiedProcessViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
