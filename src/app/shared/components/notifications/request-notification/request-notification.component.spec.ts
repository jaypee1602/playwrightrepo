import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RequestNotificationComponent } from './request-notification.component';

describe('RequestNotificationComponent', () => {
  let component: RequestNotificationComponent;
  let fixture: ComponentFixture<RequestNotificationComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [RequestNotificationComponent],
        imports: [MatProgressSpinnerModule],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
