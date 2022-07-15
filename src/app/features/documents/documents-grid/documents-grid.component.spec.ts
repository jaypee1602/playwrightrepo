import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { PartnersSelectModule } from '@app/components/partners-select/partners-select.module';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/components/status-select/status-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { DocumentsGridComponent } from './documents-grid.component';

describe('DocumentsGridComponent', () => {
  let component: DocumentsGridComponent;
  let fixture: ComponentFixture<DocumentsGridComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [DocumentsGridComponent],
        imports: [
          SharedTestModule.forRoot(),
          BrowserAnimationsModule,
          RefObjectSelectModule,
          TranslateModule.forRoot(),
          CategoriesSelectModule,
          PartnersSelectModule,
          UsersSelectModule,
          StatusSelectModule,
          TealUIModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
