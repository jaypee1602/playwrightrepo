import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormBuilder } from '@angular/forms';
import { getCategoriesAll } from '@app/core/entities';
import { CategoriesSelectContainer } from './categories-select.container';
import { CategoriesSelectComponent } from './categories-select.component';

describe('CategoriesSelectContainer', () => {
  let fixture: ComponentFixture<CategoriesSelectContainer>;
  let instance: CategoriesSelectContainer;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [CategoriesSelectContainer, CategoriesSelectComponent],
        imports: [
          BrowserAnimationsModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
        ],
        providers: [
          provideMockStore({
            selectors: [{ selector: getCategoriesAll, value: [] }],
          }),
          { provide: FormBuilder, useValue: formBuilder },
        ],
      });

      fixture = TestBed.createComponent(CategoriesSelectContainer);
      instance = fixture.componentInstance;

      instance.formGroup = formBuilder.group({
        category: [''],
        subCategory: [''],
      });
    }),
  );

  it('should create', () => {
    fixture.detectChanges();
    expect(instance).toBeTruthy();
  });
});
