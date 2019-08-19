import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {CategoriesSelectComponent} from './categories-select.component';
import {MatSelectModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

describe('CategoriesSelectComponent', () => {
  let component: CategoriesSelectComponent;
  let fixture: ComponentFixture<CategoriesSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CategoriesSelectComponent],
      imports: [
        BrowserAnimationsModule,
        MatSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriesSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
