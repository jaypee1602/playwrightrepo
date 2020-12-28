import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {DocumentsGridComponent} from './documents-grid.component';
import {ButtonModule} from '@app/components/button/button.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {StatusSelectModule} from '@app/components/status-select/status-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';

describe('DocumentsGridComponent', () => {
  let component: DocumentsGridComponent;
  let fixture: ComponentFixture<DocumentsGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentsGridComponent ],
      imports: [
        SharedTestModule.forRoot(),
        BrowserAnimationsModule,
        ButtonModule,
        RefObjectSelectModule,
        TranslateModule.forRoot(),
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
