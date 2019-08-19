import {Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, flatMap, filter} from 'rxjs/operators';
import {MatDialog} from '@angular/material';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './partners.actions';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';
import {State} from '@app/core/store';

@Injectable()
export class PartnersEffects {

  deletePartner$ = createEffect(() => this.actions$.pipe(
    ofType(actions.DeletePartner),
    map(({partnerId}) => partnerId),
    flatMap(partnerId => this.showDialog(ConfirmDialogComponent, partnerId, 'Wollen Sie das Vertragspartner wirklich löschen?')),
    map(id => EntityActions.PartnersActions.DeletePartner({id}))
  ));

  showDialog = (component, partnerId, title) => {
    const dialogRef = this.dialog.open(component, {
      maxWidth: '450px',
      panelClass: 'dialog-centered',
      data: title
    });
    return dialogRef.afterClosed().pipe(
      filter(result => !!result),
      map(() => partnerId)
    );
  };


  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
    private dialog: MatDialog
  ) {
  }

}
