import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {FileUploadContainer} from './file-upload.container';
import {ButtonModule} from '@app/components/button/button.module';
import {MatDialogModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';

describe('FileUploadContainer', () => {
  let component: FileUploadContainer;
  let fixture: ComponentFixture<FileUploadContainer>;


  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FileUploadContainer],
      imports: [
        HttpClientModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        MatDialogModule,
        ButtonModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FileUploadContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
