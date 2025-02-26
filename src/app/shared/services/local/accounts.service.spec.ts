import { TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';

import * as fromStore from '@app/store';
import { StoreModule } from '@ngrx/store';

import { firstValueFrom, of } from 'rxjs';
import { AccountService } from './accounts.service';

import { BankAccountsApiService } from '../api';

class MockBankAccountsApiService {
  getPaymentAccountsOfRefObject(refId: number) {
    return of([
      { bookingAccountId: 1416, aliasName: 'Mock Alias' }
    ]);
  }
}

/**
 * This test is not complete. It is just a starting point to refactor the service.
 * The tests currently still use global mock data, as functions (the store) are used outside of this test.
 */
describe('AccountService', () => {

  let store: MockStore;
  let service: AccountService

  const initialState = {
    "entity": {
      "refObjects": {
        "ids": [
          2,
          3
        ],
        "entities": {
          "2": {
            "nodeType": "REF_PERSON",
            "id": 2,
            "bookingAccounts": [
              {
                "id": 1414,
                "name": "Main-TestAccount",
                "accountNumber": 1801,
                "accountType": "BANK_ACCOUNT",
              }
            ]
          },
          "3": {
            "nodeType": "REF_ENTERPRISE",
            "id": 3,
            "bookingAccounts": [
              {
                "id": 1415,
                "name": "Savings-TestAccount",
                "accountNumber": 1802,
                "accountType": "BANK_ACCOUNT",
              },
              {
                "id": 1416,
                "name": "Secondary-TestAccount",
                "accountNumber": 1803,
                "accountType": "BANK_ACCOUNT",
              },
            ]
          }
        },
        "commonAccounts": [
          {
            "id": 1410,
            "uuid": "94b34f19-3311-47d0-b79d-d519b72facc5",
            "created": "2025-02-18T12:32:51.660+00:00",
            "updated": null,
            "name": "Einstellungen in gesamthänderisch gebundene Rücklagen (mit Aufteilung für Kapitalkontenentwicklung)",
            "position": 0,
            "accountNumber": 7781,
            "accountType": "GENERAL",
            "bookable": true,
            "accountCategory": {
              "id": 160,
              "uuid": "ca5c0344-adc6-4c1b-9e0d-c720c93472aa",
              "created": "2025-02-18T12:32:51.597+00:00",
              "updated": null,
              "name": "Verwendung in andere Rücklagen",
              "position": 29,
              "children": [],
              "accountIds": [
                1405,
                1406,
                1407,
                1408,
                1409,
                1410,
                1411
              ]
            },
            "refEnterpriseAccountGroup": null,
            "refEstateAccountGroup": null,
            "refPersonAccountGroup": null,
            "refEnterpriseAccountGroupCaption": null,
            "refEstateAccountGroupCaption": null,
            "refPersonAccountGroupCaption": null
          },
        ],
        "taxAccounts": []
      },
    },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
      ],
      providers: [
        { provide: BankAccountsApiService, useClass: MockBankAccountsApiService },
        provideMockStore({
          initialState
        }),
      ],
    });

    store = TestBed.inject(MockStore);
    service = TestBed.inject(AccountService);
  });

  describe('getAccountAliasNameStringForBankAccounts', () => {

    beforeEach(async () => {
      await firstValueFrom(service.getBookingAccounts(3));
    });

    it('should return an empty string if account is not a bank account', async () => {

      const result = await firstValueFrom(service.getAccountAliasNameStringForBankAccounts(3, 1410));
      expect(typeof result).toBe('string');
      expect(result).toBe('');
    });

    it('should return an empty string if bank account is not found by id', async () => {
      const result = await firstValueFrom(service.getAccountAliasNameStringForBankAccounts(3, -1));
      expect(typeof result).toBe('string');
      expect(result).toBe('');
    });

    it('should return the account alias if it was found via the id', async () => {
      const result = await firstValueFrom(service.getAccountAliasNameStringForBankAccounts(3, 1416));
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result).toBe("Mock Alias");
    });

  });

  describe('getAllAccountsAliasNameByIdBankAccounts', () => {

    beforeEach(async () => {
      await firstValueFrom(service.getBookingAccounts(3));
    });

    it('should return an account name string if account is not a bank account', async () => {

      const result = await firstValueFrom(service.getAllAccountsAliasNameByIdBankAccounts(3, 1410));
      expect(typeof result).toBe('string');
      expect(result).toBe("Einstellungen in gesamthänderisch gebundene Rücklagen (mit Aufteilung für Kapitalkontenentwicklung)");
    });

    it('should return an empty string if bank account is not found by id', async () => {
      const result = await firstValueFrom(service.getAllAccountsAliasNameByIdBankAccounts(3, -1));
      expect(typeof result).toBe('string');
      expect(result).toBe('');
    });

    it('should return the account alias if it was found via the id', async () => {
      const result = await firstValueFrom(service.getAllAccountsAliasNameByIdBankAccounts(3, 1416));
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result).toBe("Mock Alias");
    });

  });

});