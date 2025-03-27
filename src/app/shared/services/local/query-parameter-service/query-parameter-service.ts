import { ActivatedRoute, Params, Router } from "@angular/router";
import { BehaviorSubject, debounceTime, distinctUntilChanged, map, Observable, shareReplay, tap } from "rxjs";
import { Injectable } from '@angular/core';
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";

export type QueryParameter = string | number | boolean | null;

@UntilDestroy()
@Injectable({
    providedIn: 'root'
})
export class QueryParameterService<T extends Params> {

    private chachedQueryParams: BehaviorSubject<Params> = new BehaviorSubject<Params>({});

    constructor(
        private route: ActivatedRoute,
        private router: Router,
    ) {
        // Subscribe to the query parameters and update the cached value
        // Each new subscription via listen will get the last value
        this.queryParams
            .pipe(untilDestroyed(this))
            .subscribe((params) => {
                this.chachedQueryParams.next(params);
            });
    }

    /**
    * Get the current query parameters.
    * An extra function is needed for testing purposes
    * @returns {Params} The current query parameters
    */
    private get queryParams(): Observable<Params> {
        return this.route.queryParams;
    }

    getParam(key: keyof T) {
        return this.chachedQueryParams.value[key as string];
    }

    listen(...keys: (keyof T)[]): Observable<Partial<T>> {
        return this.chachedQueryParams
            .pipe(
                map((queryParams) => filterObjectByKeys(queryParams, keys as string[])),
                distinctUntilChanged(),
                debounceTime(120),
                shareReplay(1)
            );
    }

    /**
     * Update a query parameter in the URL
     * @param key {string} The query parameter key
     * @param value {QueryParameter | QueryParameter[]} The query parameter value
     */
    setParam(key: keyof T, value: QueryParameter | QueryParameter[]): void {
        this.router.navigate([], {
            queryParams: {
                [key]: value,
            },
            queryParamsHandling: 'merge',
        });
    }

    /**
     * Update multiple query parameters in the URL
     * @param params {Params} The query parameters to update
     */
    setParams(params: Partial<T>): void {
        this.router.navigate([], {
            queryParams: params,
            queryParamsHandling: 'merge',
        });
    }

}

function filterObjectByKeys(
    obj: object,
    keys: string[]
) {
    return keys.reduce((result, key) => {
        if (key in obj) {
            result[key] = obj[key];
        }
        return result;
    }, {});
}