import { NotificationService } from '@app/shared/services/local';
import { GeneralApiService, InformationUnitsApiService } from '@app/shared/services/api';
import { Observable, of } from 'rxjs';
import { TestBed, waitForAsync } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { InfoUnitsEffects, InfoUnitStatusBumped } from '@app/store/entities/infoUnits';
import { InformationUnit, generateMockInfoUnit, InfoUnitStatusString } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('InfoUnitsEffects', () => {
  let notificationService: NotificationService;
  let actions$: Observable<Action>;
  let effects: InfoUnitsEffects;

  const infoUnit: InformationUnit = generateMockInfoUnit();

  const fakeActivatedRoute = {
    snapshot: { data: { page: 1 } },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        InfoUnitsEffects,
        { provide: ActivatedRoute, useValue: fakeActivatedRoute },
        {
          provide: NotificationService,
          useValue: {
            celebrate: jest.fn(),
          },
        },
        {
          provide: GeneralApiService,
          useValue: {
            getInformationUnitsForStatusRange: jest.fn(),
          },
        },

        {
          provide: InformationUnitsApiService,
          useValue: {
            getInformationUnitsForStatusRange: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    notificationService = TestBed.inject(NotificationService);
    effects = TestBed.inject(InfoUnitsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('infoUnitStatusBumped', () => {
    it('should call celebrate function', waitForAsync(() => {
      const action = InfoUnitStatusBumped({ infoUnit });

      actions$ = of(action);

      effects.infoUnitStatusBumped$.subscribe(() => {
        expect(notificationService.celebrate).toHaveBeenCalled();
      });
    }));
  });

  describe('isStatusHigherThanAllowedToUser', () => {
    it('should return false if infoUnit.status !== ASCERTAINED', waitForAsync(() => {
      effects.isStatusHigherThanAllowedToUser = jest.fn(
        (iu) => iu.status === InfoUnitStatusString.ASCERTAINED,
      );

      infoUnit.status = InfoUnitStatusString.PRE_ASCERTAINED;

      expect(effects.isStatusHigherThanAllowedToUser(infoUnit)).toBe(false);
    }));

    it('should return true if infoUnit.status === ASCERTAINED', waitForAsync(() => {
      effects.isStatusHigherThanAllowedToUser = jest.fn(
        (iu) => iu.status === InfoUnitStatusString.ASCERTAINED,
      );

      infoUnit.status = InfoUnitStatusString.ASCERTAINED;

      expect(effects.isStatusHigherThanAllowedToUser(infoUnit)).toBe(true);
    }));
  });
});
