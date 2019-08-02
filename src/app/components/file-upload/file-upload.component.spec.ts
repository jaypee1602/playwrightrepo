import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {FileUploadContainer} from './file-upload.container';

describe('FileUploadComponent', () => {
  let component: FileUploadContainer;
  let fixture: ComponentFixture<FileUploadContainer>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FileUploadContainer]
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
