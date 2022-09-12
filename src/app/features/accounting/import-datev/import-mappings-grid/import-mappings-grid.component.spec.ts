import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ImportMappingsGridComponent } from './import-mappings-grid.component';

describe('ImportMappingsGridComponent', () => {
  let component: ImportMappingsGridComponent;
  let fixture: ComponentFixture<ImportMappingsGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImportMappingsGridComponent],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), NoopAnimationsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImportMappingsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
