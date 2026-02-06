import { Page } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { UPLOAD_DOCUMENTS_LOCATORS } from '../locators/upload_documents_locators';

export class UploadDocumentsPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async uploadFile(filePath: string) {
        await this.webActions.uploadFile(filePath, UPLOAD_DOCUMENTS_LOCATORS.fileInput);
    }

    async clickUpload() {
        await this.webActions.clickButton('Upload');
    }

    async waitForSuccessMessage() {
        await this.webActions.waitForText('Document uploaded successfully', 10000);
    }

    async isDocumentInList(documentName: string): Promise<boolean> {
        return await this.webActions.isTextVisible(documentName, 5000);
    }
}
