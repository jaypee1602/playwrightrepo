import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {TasksNotificationsComponent} from './tasks-notifications.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {SharedTestModule} from '@app/shared/shared.module';
import {TasksNotificationsService} from '@app/core/services';


describe('TasksNotificationsComponent', () => {
  let component: TasksNotificationsComponent;
  let fixture: ComponentFixture<TasksNotificationsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [TasksNotificationsService],
      declarations: [TasksNotificationsComponent],
      imports: [
        BrowserAnimationsModule,
        SharedTestModule.forRoot()
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TasksNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
