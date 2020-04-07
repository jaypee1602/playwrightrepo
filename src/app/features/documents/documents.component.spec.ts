import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {DocumentsComponent} from './documents.component';
import {
  MatCheckboxModule,
  MatDatepickerModule,
  MatFormFieldModule,
  MatIconModule,
  MatProgressSpinnerModule,
  MatTableModule
} from '@angular/material';
import {DocumentsGridComponent} from '@app/features/documents/documents-grid/documents-grid.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {ReactiveFormsModule} from '@angular/forms';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import {HttpClientModule} from '@angular/common/http';

describe('DocumentsComponent', () => {
  let component: DocumentsComponent;
  let fixture: ComponentFixture<DocumentsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DocumentsComponent, DocumentsGridComponent],
      imports: [
        ReactiveFormsModule,
        HttpClientModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        MatIconModule,
        MatFormFieldModule,
        MatDatepickerModule,
        MatTableModule,
        MatProgressSpinnerModule,
        RefObjectSelectModule,
        ButtonModule,
        CategoriesSelectModule,
        PartnersSelectModule,
        MatCheckboxModule,
        FilePreviewModule
      ]
    })
      .compileComponents();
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
