import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { StatusSelectModule } from '@app/shared/components/status-select/status-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DocumentsGridComponent } from './documents-grid.component';

describe('DocumentsGridComponent', () => {
  let component: DocumentsGridComponent;
  let fixture: ComponentFixture<DocumentsGridComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DocumentsGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        RefObjectSelectModule,
        TranslateModule.forRoot(),
        CategoriesSelectModule,
        PartnersSelectModule,
        ApolloTestingModule,
        UsersSelectModule,
        StatusSelectModule,
        TealUIModule,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
