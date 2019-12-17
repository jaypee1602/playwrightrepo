import {CategoriesSelectComponent} from './categories-select.component';
import {MatSelectModule} from '@angular/material';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';

describe('CategoriesSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: CategoriesSelectComponent,
    imports: [
      CommonModule,
      ReactiveFormsModule,
      MatSelectModule
    ],
  });

  let spectator: Spectator<CategoriesSelectComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot with horizontalFields=true', () => {
    spectator.setInput('formGroup', new FormGroup({
      category: new FormControl(),
      subCategory: new FormControl(),
    }));
    spectator.setInput('horizontalFields', true);
    const categories = [{id: '1', name: 'test name', children: []}];
    spectator.setInput('categories', categories);
    spectator.setInput('categoryId', '1');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with horizontalFields=false', () => {
    spectator.setInput('formGroup', new FormGroup({
      category: new FormControl(),
      subCategory: new FormControl(),
    }));
    spectator.setInput('horizontalFields', false);
    const categories = [{id: '1', name: 'test name', children: []}];
    spectator.setInput('categories', categories);
    spectator.setInput('categoryId', '1');
    expect(spectator.fixture).toMatchSnapshot();
  });
});
