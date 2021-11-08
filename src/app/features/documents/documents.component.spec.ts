import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentsGridComponent } from '@app/features/documents/documents-grid/documents-grid.component';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { PartnersSelectModule } from '@app/components/partners-select/partners-select.module';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/components/status-select/status-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { ScheduleGridModule } from '@app/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { TealUIModule } from '@teal-ui';
import { DocumentsComponent } from './documents.component';

describe('DocumentsComponent', () => {
  let component: DocumentsComponent;
  let fixture: ComponentFixture<DocumentsComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [DocumentsComponent, DocumentsGridComponent],
        imports: [
          SharedTestModule.forRoot(),
          RefObjectSelectModule,
          CategoriesSelectModule,
          PartnersSelectModule,
          UsersSelectModule,
          StatusSelectModule,
          TranslateModule.forRoot(),
          FilePreviewModule,
          ScheduleGridModule,
          TealUIModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
