import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { GetWidgetDataQuery, GetWidgetDataResponse, GetWidgetDataResult, GetWidgetDataVariables } from './interface';

@Injectable({
    providedIn: 'root'
})
export class WidgetDataService {

    constructor(private apollo: Apollo) { }

    getData<Result extends GetWidgetDataResult, Variables extends GetWidgetDataVariables>(
        query: GetWidgetDataQuery<Result, Variables>,
        options: Variables
    ): Observable<GetWidgetDataResponse<Result>> {
        return this
            .apollo
            .query({
                query,
                fetchPolicy: 'no-cache',
                variables: {
                    ...options,
                },
            })
            .pipe(
                map(({ data, errors }) => {
                    // handle errors and return no data
                    if (errors !== undefined) {
                        return {
                            hasError: true,
                            errors,
                            data: null
                        }
                    }

                    // return data
                    return {
                        hasError: false,
                        errors: undefined,
                        data
                    }
                })
            );
    }

}