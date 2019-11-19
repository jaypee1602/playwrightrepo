import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TaskManagerComponent} from './task-manager.component';
import {MatSnackBarModule} from '@angular/material';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('TaskManagerComponent', () => {
  let component: TaskManagerComponent;
  let fixture: ComponentFixture<TaskManagerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TaskManagerComponent],
      imports: [
        CardViewModule,
        MatSnackBarModule,
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
