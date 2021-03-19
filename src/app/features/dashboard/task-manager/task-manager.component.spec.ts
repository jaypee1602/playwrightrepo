import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CardViewModule } from '@app/components/card-view/card-view.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { TaskManagerComponent } from './task-manager.component';

describe('TaskManagerComponent', () => {
  let component: TaskManagerComponent;
  let fixture: ComponentFixture<TaskManagerComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [TaskManagerComponent],
        imports: [
          RouterModule,
          CardViewModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
