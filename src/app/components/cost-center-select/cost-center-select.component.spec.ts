import {CostCenterSelectComponent} from './cost-center-select.component';
import {MatSelectModule} from '@angular/material';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';
import {inject} from '@angular/core/testing';

describe('CostCenterSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: CostCenterSelectComponent,
    imports: [
      CommonModule,
      ReactiveFormsModule,
      MatSelectModule
    ],
  });

  let spectator: Spectator<CostCenterSelectComponent>;
  let fb: FormBuilder;

  beforeEach(inject([FormBuilder], (service) => {
    fb = service;
    spectator = createComponent();
  }))

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with params', () => {
    spectator.setInput('formGroup', new FormGroup({
      id: new FormControl(),
    }));
    spectator.setInput('title', 'test title');
    const costList = [{id: 1, name: 'Item1'}, {id: 2, name: 'Item2'}, {id: 3, name: 'Item3'}];
    spectator.setInput('costLists', costList);
    spectator.setInput('selectedCostId', 2);
    expect(spectator.fixture).toMatchSnapshot();
  });
});
