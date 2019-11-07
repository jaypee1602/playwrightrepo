import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UpsertUserComponent} from './upsert-user.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatCheckboxModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';

describe('UpsertUserComponent', () => {
  let component: UpsertUserComponent;
  let fixture: ComponentFixture<UpsertUserComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UpsertUserComponent],
      imports: [
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        ReactiveFormsModule,
        MatFormFieldModule,
        MatCheckboxModule,
        MatInputModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        UsersSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
