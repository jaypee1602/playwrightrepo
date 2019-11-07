import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {ForwardDialogComponent} from './forward-dialog.component';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';

describe('ForwardDialogComponent', () => {
  let component: ForwardDialogComponent;
  let fixture: ComponentFixture<ForwardDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ForwardDialogComponent],
      imports: [
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        UsersSelectModule,
        TextareaFieldModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwardDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
