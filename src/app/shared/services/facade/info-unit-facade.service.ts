import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { EntityActions } from '@app/store/entities';
import {
  getInfoUnitById,
  getInfoUnitIsBumped,
  getInfoUnitIsUpdating,
  getInfoUnitsAll,
  getInfoUnitsByRefObject,
  getInfoUnitsByStatusRange,
  getInfoUnitsIsLoading,
  getInfoUnitsPagination,
  getSelectedInfoUnit,
} from '@app/store/entities/infoUnits';
import { Observable } from 'rxjs';
import {
  InfoUnitStatusString,
  InformationUnit,
  InformationUnitsResponse,
  LoadInfoUnitsParams,
  State,
} from '@app/shared/models';
import { getSelectedInformationUnit, getSelectedInformationUnitId } from '@app/store/unified-process-view';
import { InformationUnitsApiService } from '@app/shared/services/api';
import { Router } from '@angular/router';
import { routesList } from '@app/shared/constants';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitFacadeService {
  constructor(
    private store: Store<State>,
    private informationUnitsApiService: InformationUnitsApiService,
    private router: Router,
  ) {}

  public loadInfoUnits(loadInfoUnitsParams: LoadInfoUnitsParams): void {
    this.store.dispatch(
      EntityActions.InfoUnitsActions.loadInfoUnits({
        ...loadInfoUnitsParams,
      }),
    );
  }

  public navigateToUPVPageWithIntoUnitId(
    min?: string,
    max?: string,
    infoUnitId?: number | string,
    pageSize?: number,
    step?: number,
    isHiddenOnUpv?: 'true' | 'false',
  ): void {
    this.informationUnitsApiService
      .getPageByInfoUnitId(min, max, infoUnitId, pageSize, isHiddenOnUpv)
      .subscribe((response) => {
        this.router.navigate([routesList.unifiedProcessView], {
          queryParams: {
            page: response.pageNumber,
            step,
            infoUnitId,
          },
        });
      });
  }

  public loadApiInfoUnits(
    minStatus?: InfoUnitStatusString,
    maxStatus?: InfoUnitStatusString,
    page?: number,
    size?: number,
    isHiddenOnUpv?: boolean,
  ): Observable<InformationUnitsResponse> {
    return this.informationUnitsApiService.getInformationUnitsForStatusRange({
      isHiddenOnUpv,
      minStatus,
      maxStatus,
      page,
      size,
    });
  }

  public loadInfoUnitById(infoUnitId: number | string): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnitById({ infoUnitId }));
  }

  public loadSelectedInfoUnit(infoUnitId: number): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadSelectedInfoUnit({ infoUnitId }));
  }

  public deleteInfoUnit(): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.InfoUnitUnSelect());
  }

  public infoUnitClearState(): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.InfoUnitsClearState());
  }

  public getInfoUnitIsUpdating(): Observable<boolean> {
    return this.store.select(getInfoUnitIsUpdating);
  }

  public getInfoUnitsIsLoading(): Observable<boolean> {
    return this.store.select(getInfoUnitsIsLoading);
  }

  public getInfoUnitIsBumped(): Observable<boolean> {
    return this.store.select(getInfoUnitIsBumped);
  }

  public getInfoUnitsByStatusRange(min?: string, max?: string) {
    return this.store.select(getInfoUnitsByStatusRange({ min, max }));
  }

  public getInfoUnitsPagination() {
    return this.store.select(getInfoUnitsPagination);
  }

  public getInfoUnitById(infoUnitId: number): Observable<InformationUnit> {
    return this.store.select(getInfoUnitById(infoUnitId));
  }

  public getSelectedInfoUnit(): Observable<InformationUnit> {
    return this.store.select(getSelectedInfoUnit);
  }

  public updateSelectedInfoUnit(infoUnit): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadSelectedInfoUnitSuccess({ infoUnit }));
  }

  public updateAllInfoUnits(infoUnits): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits }));
  }

  public getInfoUnits(): Observable<InformationUnit[]> {
    return this.store.select(getInfoUnitsAll);
  }

  public getSelectedInformationUnitId(): Observable<number> {
    return this.store.select(getSelectedInformationUnitId);
  }

  public getSelectedInformationUnit(): Observable<InformationUnit> {
    return this.store.select(getSelectedInformationUnit);
  }

  public getInfoUnitsByRefObject(refObjectId: number): Observable<InformationUnit[]> {
    return this.store.select(getInfoUnitsByRefObject(refObjectId));
  }
}
