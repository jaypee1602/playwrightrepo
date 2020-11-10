import {ConfirmDialogComponent} from './confirm-dialog.component';
import {MatDialogModule, MatButtonModule, MAT_DIALOG_DATA} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CommonModule} from '@angular/common';
import {RouterTestingModule} from '@angular/router/testing';

describe('ConfirmDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ConfirmDialogComponent,
    imports: [
      CommonModule,
      RouterTestingModule,
      MatDialogModule,
      MatButtonModule
    ],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: {}},
    ],
  });

  it('should match snapshot without dialogData', () => {
    const spectator = createComponent();
    expect(spectator.fixture).toMatchSnapshot();
  });
});

describe('ConfirmDialogComponent', () => {
  const dialogData = {
    text: 'test text',
    confirmButtonLabel: 'confirm button label',
    cancelButtonLabel: 'cancel button label',
    isInfoMode: true,
  };
  const createComponent = createComponentFactory({
    component: ConfirmDialogComponent,
    imports: [
      CommonModule,
      RouterTestingModule,
      MatDialogModule,
      MatButtonModule
    ],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: dialogData},
    ],
  });

  it('should match snapshot with dialogData.isInfoMode = true', () => {
    const spectator = createComponent();
    expect(spectator.fixture).toMatchSnapshot();
  });
});

describe('ConfirmDialogComponent', () => {
  const dialogData = {
    text: 'test text',
    confirmButtonLabel: 'confirm button label',
    cancelButtonLabel: 'cancel button label',
    isInfoMode: false,
  };
  const createComponent = createComponentFactory({
    component: ConfirmDialogComponent,
    imports: [
      CommonModule,
      RouterTestingModule,
      MatDialogModule,
      MatButtonModule
    ],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: dialogData},
    ],
  });

  it('should match snapshot with dialogData.isInfoMode = false', () => {
    const spectator = createComponent();
    expect(spectator.fixture).toMatchSnapshot();
  });
});
