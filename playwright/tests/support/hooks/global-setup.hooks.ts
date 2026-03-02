import { BeforeAll } from '@cucumber/cucumber';
import { CONSTANTS } from '../../../test_data/constants';

BeforeAll({ timeout: CONSTANTS.TIMEOUTS.MEDIUM }, async function () {
    console.log('🚀 Starting test suite...');
    // Add any global setup here if needed in the future
    // For now, each test will handle its own authentication
});
