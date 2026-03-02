import { Page } from '@playwright/test';

/**
 * ApiActions - API/HTTP operations and request handling
 * Provides methods for making authenticated API calls
 */
export class ApiActions {
    readonly page: Page;
    private bearerToken: string | null = null;

    constructor(page: Page, bearerToken?: string) {
        this.page = page;
        if (bearerToken) {
            this.bearerToken = bearerToken;
        }
    }

    /**
     * Set the bearer token for API requests
     * @param token - Bearer token string
     */
    setBearerToken(token: string): void {
        this.bearerToken = token;
    }

    /**
     * Get the current bearer token
     * @returns Bearer token or null
     */
    getBearerToken(): string | null {
        return this.bearerToken;
    }

    /**
     * Make a GET request
     * @param url - API endpoint URL
     * @param options - Additional fetch options
     * @returns Response data
     */
    async get(url: string, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const response = await fetch(url, { ...options, method: 'GET', headers });
        return response.json();
    }

    /**
     * Make a POST request
     * @param url - API endpoint URL
     * @param body - Request body
     * @param options - Additional fetch options
     * @returns Response data
     */
    async post(url: string, body: any, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const response = await fetch(url, {
            ...options,
            method: 'POST',
            headers,
            body: JSON.stringify(body),
        });
        return response.json();
    }

    /**
     * Make a PUT request
     * @param url - API endpoint URL
     * @param body - Request body
     * @param options - Additional fetch options
     * @returns Response data
     */
    async put(url: string, body: any, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const response = await fetch(url, {
            ...options,
            method: 'PUT',
            headers,
            body: JSON.stringify(body),
        });
        return response.json();
    }

    /**
     * Make a PATCH request
     * @param url - API endpoint URL
     * @param body - Request body
     * @param options - Additional fetch options
     * @returns Response data
     */
    async patch(url: string, body: any, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const response = await fetch(url, {
            ...options,
            method: 'PATCH',
            headers,
            body: JSON.stringify(body),
        });
        return response.json();
    }

    /**
     * Make a DELETE request
     * @param url - API endpoint URL
     * @param options - Additional fetch options
     * @returns Response data
     */
    async delete(url: string, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const response = await fetch(url, { ...options, method: 'DELETE', headers });
        return response.json();
    }

    /**
     * Make a request with custom method
     * @param method - HTTP method
     * @param url - API endpoint URL
     * @param body - Optional request body
     * @param options - Additional fetch options
     * @returns Response data
     */
    async request(method: string, url: string, body?: any, options?: RequestInit): Promise<any> {
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'Content-Type': 'application/json',
            ...options?.headers,
        };
        const config: RequestInit = {
            ...options,
            method,
            headers,
        };
        
        if (body) {
            config.body = JSON.stringify(body);
        }
        
        const response = await fetch(url, config);
        return response.json();
    }
}
