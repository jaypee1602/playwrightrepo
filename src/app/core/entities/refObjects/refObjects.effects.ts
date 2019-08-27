import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, exhaustMap, map} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';

import {ApiService} from '@app/core/services';
import {RefObjActions} from './refObjects.actions';

@Injectable()
export class RefObjEffects {

  refObjects: any = [
    {
      nodeType: 'refPerson',
      id: 1,
      nodeIdentifier: 'REF_PERSON',
      parentIds: [],
      childrenIds: [2, 3],
      firstName: 'firstName',
      lastName: 'lastName'
    },
    {
      nodeType: 'refEstate',
      id: 2,
      nodeIdentifier: 'REF_ESTATE',
      parentIds: [1, 4],
      childrenIds: [8],
      name: 'name1',
    },
    {
      nodeType: 'refEnterprise',
      id: 3,
      nodeIdentifier: 'REF_ENTERPRISE',
      parentIds: [1],
      childrenIds: [5, 6],
      name: 'name2',
    },
    {
      nodeType: 'refPerson',
      id: 4,
      nodeIdentifier: 'REF_PERSON',
      parentIds: [],
      childrenIds: [2],
      firstName: 'firstName2',
      lastName: 'lastName2'
    },
    {
      nodeType: 'refEnterprise',
      id: 5,
      nodeIdentifier: 'REF_ENTERPRISE',
      parentIds: [3],
      childrenIds: [7],
      name: 'name3',
    },
    {
      nodeType: 'refEnterprise',
      id: 6,
      nodeIdentifier: 'REF_ENTERPRISE',
      parentIds: [3],
      childrenIds: [],
      name: 'name4',
    },
    {
      nodeType: 'refEnterprise',
      id: 7,
      nodeIdentifier: 'REF_ENTERPRISE',
      parentIds: [5],
      childrenIds: [],
      name: 'name5',
    },
    {
      nodeType: 'refEnterprise',
      id: 8,
      nodeIdentifier: 'REF_ENTERPRISE',
      parentIds: [2],
      childrenIds: [],
      name: 'name6',
    }
  ];

  // loadRefObjects$ = createEffect(() => this.actions$.pipe(
  //   ofType(RefObjActions.RefObjLoad),
  //   exhaustMap(({refRootId}) => this.apiService.getRefObject(refRootId)),
  //   map(refObject => RefObjActions.RefObjLoadSuccess({refObject})),
  //   catchError(error => of(RefObjActions.RefObjLoadFail({error})))
  // ));

  // updateRefObjects$ = createEffect(() => this.actions$.pipe(
  //   ofType(RefObjActions.RefObjectsUpdate),
  //   map(({refObject}) => RefObjActions.RefObjLoadSuccess({refObject}))
  // ));

  loadRefObjects$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.RefObjLoad),
    exhaustMap(({refRootId}) => this.apiService.getRefObject(refRootId)),
    map(refObjects => RefObjActions.RefObjLoadSuccess({refObjects: this.refObjects})),
    catchError(error => of(RefObjActions.RefObjLoadFail({error})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
