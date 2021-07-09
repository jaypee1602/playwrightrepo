import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { ImportContainersGridComponent } from './import-containers-grid.component';

describe('ImportContainersGridComponent', () => {
  let component: ImportContainersGridComponent;
  let fixture: ComponentFixture<ImportContainersGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImportContainersGridComponent],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImportContainersGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
