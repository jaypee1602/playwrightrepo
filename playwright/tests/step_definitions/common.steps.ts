import { Given, When, Then } from '@cucumber/cucumber';
import { uris } from '../../config/pages';
import { CustomWorldClass } from '../support/custom-world';

When('User navigates to {string}', async function (this: CustomWorldClass, page: string) {
    const uri = uris[page as keyof typeof uris];
    if (!uri) throw new Error(`Page "${page}" not found in uris config`);
    await this.page.goto(`${process.env.BASE_URL}${uri}`);
    await this.loginPage.dismissModalIfVisible();
});
