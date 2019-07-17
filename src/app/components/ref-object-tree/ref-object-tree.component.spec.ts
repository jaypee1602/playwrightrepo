import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RefObjectTreeComponent } from './ref-object-tree.component';

describe('RefObjectTreeComponent', () => {
  let component: RefObjectTreeComponent;
  let fixture: ComponentFixture<RefObjectTreeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RefObjectTreeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RefObjectTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
