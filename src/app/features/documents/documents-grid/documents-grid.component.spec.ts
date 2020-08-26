import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {DocumentsGridComponent} from './documents-grid.component';
import {
  MatCheckboxModule,
  MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatNativeDateModule,
  MatTableModule
} from '@angular/material';
import {ButtonModule} from '@app/components/button/button.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ReactiveFormsModule} from '@angular/forms';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';

describe('DocumentsGridComponent', () => {
  let component: DocumentsGridComponent;
  let fixture: ComponentFixture<DocumentsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentsGridComponent ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatNativeDateModule,
        MatInputModule,
        MatCheckboxModule,
        MatIconModule,
        MatTableModule,
        MatDatepickerModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        ButtonModule,
        RefObjectSelectModule,
        CategoriesSelectModule,
        PartnersSelectModule,
        UsersSelectModule,
        StatusSelectModule
      ]
    })
    .compileComponents();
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
