import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { createComponentFactory } from '@ngneat/spectator/jest';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { TealUIModule } from '@teal-ui';
import { ConfirmDialogComponent } from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ConfirmDialogComponent,
    imports: [CommonModule, RouterTestingModule, MatDialogModule, MatButtonModule, TealUIModule],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: {} },
      {
        provide: MatDialogRef,
        useValue: {
          // eslint-disable-next-line @typescript-eslint/no-empty-function
          close() {},
        },
      },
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
    imports: [CommonModule, RouterTestingModule, MatDialogModule, MatButtonModule, TealUIModule],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: dialogData },
      {
        provide: MatDialogRef,
        useValue: {
          // eslint-disable-next-line @typescript-eslint/no-empty-function
          close() {},
        },
      },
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
    imports: [CommonModule, RouterTestingModule, MatDialogModule, MatButtonModule, TealUIModule],
    providers: [
      { provide: MAT_DIALOG_DATA, useValue: dialogData },
      {
        provide: MatDialogRef,
        useValue: {
          // eslint-disable-next-line @typescript-eslint/no-empty-function
          close() {},
        },
      },
    ],
  });

  it('should match snapshot with dialogData.isInfoMode = false', () => {
    const spectator = createComponent();
    expect(spectator.fixture).toMatchSnapshot();
  });
});
