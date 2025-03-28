import { Injectable } from '@angular/core';
import { Apollo, gql, TypedDocumentNode } from 'apollo-angular';
import { delay, map, Observable } from 'rxjs';
import { DashboardWidgetError, DashboardWidgetLoaded, DashboardWidgetLoading, DashboardWidgetService, GenericUnitWealthWidgetsResponse, GetDataResponse } from '../dashboard-ref-object.interfaces';
import { PartnerCreditorsWidgetData, PartnerCreditorsWidgetOptions } from './partner-creditors-widget.interface';

export const QUERY: TypedDocumentNode<
    GenericUnitWealthWidgetsResponse<"creditors", PartnerCreditorsWidgetData>,
    PartnerCreditorsWidgetOptions
> = gql`
    query unitWidgets($unitId: ID!, $orderBy: PageOrder!, $limit: Int!) {
        unitWidgets(unitId: $unitId) {
            unitId
            creditors(input: { limit: $limit, orderBy: $orderBy }) {
                total
                breakdown {
                    partner
                    total
                }
            }
        }
    }
`;

@Injectable({
    providedIn: 'root'
})
export class PartnerCreditorsWidgetService implements DashboardWidgetService<PartnerCreditorsWidgetData, PartnerCreditorsWidgetOptions> {

    constructor(private apollo: Apollo) { }

    getData(options): Observable<GetDataResponse<PartnerCreditorsWidgetData>> {
        return this
            .apollo
            .watchQuery({
                query: QUERY,
                fetchPolicy: 'no-cache',
                notifyOnNetworkStatusChange: true,
                variables: {
                    ...options,
                },
            })
            .valueChanges
            .pipe(
                delay(2000),
                map(({ data, loading, errors }) => {
                    // if loading, return loading state
                    if (loading) {
                        return {
                            loading: true,
                        }
                    }

                    if (errors) {
                        return {
                            hasError: true,
                            loading: false,
                            errors
                        }
                    }

                    // if no data, return empty state
                    if (!data.unitWidgets) {
                        return {
                            loading: false,
                            total: 0,
                            breakdown: []
                        };
                    }

                    // return data
                    return {
                        loading: false,
                        ...data.unitWidgets.creditors
                    };
                })
            );
    }

}