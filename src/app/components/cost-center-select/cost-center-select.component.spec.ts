import {CostCenterSelectComponent} from './cost-center-select.component';
import {MatSelectModule} from '@angular/material';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';
import {inject} from '@angular/core/testing';
import {By} from '@angular/platform-browser';

xdescribe('CostCenterSelectComponent', () => {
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

  const costList = [{id: 1, name: 'Item1'}, {id: 2, name: 'Item2'}, {id: 3, name: 'Item3'}];
  const cost = {id: 1, name: 'Item1'};

  beforeEach(inject([FormBuilder], (service) => {
    fb = service;
    spectator = createComponent();
  }));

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
    spectator.setInput('costCenters', costList);
    spectator.setInput('selectedCostId', 2);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should emit onSelectCost event, with cost, on select cost', () => {
    const fixture = spectator.fixture;
    spectator.setInput('formGroup', new FormGroup({
      id: new FormControl(),
    }));
    spectator.setInput('costCenters', costList);

    spyOn(spectator.component.onSelectCost, 'emit');

    const selectEl = fixture.debugElement.query(By.css('mat-select'));
    selectEl.triggerEventHandler('selectionChange', { value: cost.id });

    expect(spectator.component.onSelectCost.emit).toHaveBeenCalledTimes(1);
    expect(spectator.component.onSelectCost.emit).toHaveBeenCalledWith(cost);
  });

  it('should emit onSelectCost event, with null, on clear select', () => {
    const fixture = spectator.fixture;
    spectator.setInput('formGroup', new FormGroup({
      id: new FormControl(),
    }));
    spectator.setInput('costCenters', costList);

    spyOn(spectator.component.onSelectCost, 'emit');

    const selectEl = fixture.debugElement.query(By.css('mat-select'));
    selectEl.triggerEventHandler('selectionChange', { value: null });

    expect(spectator.component.onSelectCost.emit).toHaveBeenCalledTimes(1);
    expect(spectator.component.onSelectCost.emit).toHaveBeenCalledWith(null);
  });
});
