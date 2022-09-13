import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  EntityActions,
  getInfoUnitById,
  getInfoUnitIsBumped,
  getInfoUnitIsUpdating,
  getInfoUnitsAll,
  getInfoUnitsByStatusRange,
  getInfoUnitsIsLoading,
} from '@app/core/entities';
import { Observable } from 'rxjs';
import { InformationUnit } from '@app/core/models';
import { getSelectedInformationUnit, getSelectedInformationUnitId } from '@app/features/unifiedProcessView';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitFacadeService {
  constructor(private store: Store<State>) {}

  loadInfoUnits(min?: string, max?: string): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits({ min, max }));
  }

  loadInfoUnitById(infoUnitId: number): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnitById({ infoUnitId }));
  }

  getInfoUnitIsUpdating(): Observable<boolean> {
    return this.store.select(getInfoUnitIsUpdating);
  }

  getInfoUnitsIsLoading(): Observable<boolean> {
    return this.store.select(getInfoUnitsIsLoading);
  }

  getInfoUnitIsBumped(): Observable<boolean> {
    return this.store.select(getInfoUnitIsBumped);
  }

  getInfoUnitsByStatusRange(min?: number | string, max?: number | string) {
    return this.store.select(getInfoUnitsByStatusRange, { min, max });
  }

  getInfoUnitById(infoUnitId: number): Observable<InformationUnit> {
    return this.store.select(getInfoUnitById, infoUnitId);
  }

  getInfoUnits(): Observable<InformationUnit[]> {
    return this.store.select(getInfoUnitsAll);
  }

  getSelectedInformationUnitId(): Observable<number> {
    return this.store.select(getSelectedInformationUnitId);
  }

  getSelectedInformationUnit(): Observable<InformationUnit> {
    return this.store.select(getSelectedInformationUnit);
  }
}
