import { t } from '../test_data/translations';

export const PAYMENT_METHODS_DATA = {
    unit: {
        unit_name: 'Company Unit',
    },
    bank_accounts_info: [
        {
            account_name: 'Main-TestAccount',
            account_number: '111111100',
            account_type: t.checking,
            balance: '17.609,72 €',
        },
        {
            account_name: 'Savings-TestAccount',
            account_number: '111111101',
            account_type: t.savings,
            balance: '0,00 €',
        },
        {
            account_name: 'Secondary-TestAccount',
            account_number: '111111102',
            account_type: t.checking,
            balance: '17.609,72 €',
        },
        {
            account_name: 'Depot-TestAccount',
            account_number: '111111103',
            account_type: t.security,
            balance: '3.981,81 €',
        },
    ],
    alias: 'Test Alias Payment Methods',
};