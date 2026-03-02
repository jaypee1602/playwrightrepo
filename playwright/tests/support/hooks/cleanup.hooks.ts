import { After } from '@cucumber/cucumber';
import { CustomWorld } from '../custom-world';

/**
 * Cleanup Hook for Unit Creation Tests
 * Runs after scenarios tagged with @cleanup-unit to delete created test data
 */
After({ tags: '@cleanup-unit' }, async function (this: CustomWorld) {
    console.log('🧹 Running cleanup for unit creation test...');
    
    // Delete the created company unit if it exists
    if (this.companyName) {
        try {
            // Option 1: Use API to delete (fastest)
            const baseUrl = process.env.BASE_URL || 'https://dev.do24.eu';
            
            if (this.bearerToken) {
                await this.page.request.delete(`${baseUrl}/api/units/${encodeURIComponent(this.companyName)}`, {
                    headers: {
                        Authorization: this.bearerToken,
                    },
                });
                console.log(`✅ Cleaned up unit: ${this.companyName}`);
            } else {
                console.log('⚠️ No bearer token - skipping API cleanup');
                // Option 2: Delete via UI if no API token
                // await this.page.goto(`${baseUrl}/units`);
                // await this.page.getByText(this.companyName).click();
                // await this.page.getByRole('button', { name: /delete|löschen/i }).click();
                // await this.page.getByRole('button', { name: /confirm|bestätigen/i }).click();
            }
        } catch (error) {
            console.log(`⚠️ Cleanup warning: ${error}`);
            // Don't fail the test if cleanup fails
        }
    }
});
