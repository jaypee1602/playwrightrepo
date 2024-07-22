import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentsGridComponent } from '@app/features/documents/documents-grid/documents-grid.component';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/shared/components/status-select/status-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { ScheduleGridModule } from '@app/shared/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DocumentsComponent } from './documents.component';

describe('DocumentsComponent', () => {
  let component: DocumentsComponent;
  let fixture: ComponentFixture<DocumentsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DocumentsComponent, DocumentsGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        RefObjectSelectModule,
        CategoriesSelectModule,
        PartnersSelectModule,
        UsersSelectModule,
        StatusSelectModule,
        ApolloTestingModule,
        TranslateModule.forRoot(),
        ScheduleGridModule,
        TealUIModule,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
