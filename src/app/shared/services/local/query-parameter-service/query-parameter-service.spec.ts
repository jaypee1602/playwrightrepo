import { Component } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { QueryParameter, QueryParameterService } from './query-parameter-service';

@Component({ template: '' })
class BlankCmp { }

@Component({ template: '' })
class SimpleCmp { }

interface TestParams {
    param1: QueryParameter;
    param2: QueryParameter;
}

describe('QueryParameterService', () => {
    let service: QueryParameterService<TestParams>;
    let route: ActivatedRoute;
    let router: Router;
    let queryParamsSubject: Subject<any>;

    beforeEach(() => {
        queryParamsSubject = new Subject();

        TestBed.configureTestingModule({
            imports: [
                RouterModule.forRoot(
                    [{ path: '', component: BlankCmp }, { path: 'simple', component: SimpleCmp }]
                )
            ],
            providers: [
                QueryParameterService,
                { provide: ActivatedRoute, useValue: { queryParams: queryParamsSubject.asObservable() } },
                { provide: Router, useValue: { navigate: jest.fn() } }
            ]
        });

        service = TestBed.inject(QueryParameterService);
        route = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);
    });

    it('should filter query parameters correctly', (done) => {
        queryParamsSubject.next({ param1: 'value1', param2: 'value2', param3: 'value3' });

        service.listen('param1', 'param2').subscribe(params => {
            expect(params).toEqual({ param1: 'value1', param2: 'value2' });
            done();
        });
    });

    it('should listen to changes', (done) => {
        service.listen('param1', 'param2').subscribe(params => {
            expect(params).toEqual({ param1: 'value1', param2: 'value2' });
            done();
        });

        queryParamsSubject.next({ param1: 'value1', param2: 'value2', param3: 'value3' });
    });

    it('should handle empty query parameters', (done) => {
        queryParamsSubject.next({});
        service.listen('param1', 'param2').subscribe(params => {
            expect(params).toEqual({});
            done();
        });
    });

    it('should not handle if paramter is not in scope', fakeAsync(() => {
        let counter = 0;

        service.listen('param1', 'param2').subscribe(() => counter += 1);

        queryParamsSubject.next({ param3: 'value3' });

        tick(1000);
        expect(counter).toBe(1);
    }));

    it('should not handle if paramter is not changed', fakeAsync(() => {
        let counter = 0;

        service.listen('param1', 'param2').subscribe(() => counter += 1);

        queryParamsSubject.next({ param1: 'value1', param2: 'value2' });

        tick(1000);
        expect(counter).toBe(1);
    }));

    it('should debounce query parameters', (done) => {
        queryParamsSubject.next({ param1: 'value1' });
        const start = Date.now();
        service.listen('param1', 'param2').subscribe(() => {
            const duration = Date.now() - start;
            expect(duration).toBeGreaterThanOrEqual(120);
            done();
        });
    });

    it('should share the same query parameters', (done) => {
        queryParamsSubject.next({ param1: 'value1' });
        const observable = service.listen('param1', 'param2');

        observable.subscribe(params => {
            expect(params).toEqual({ param1: 'value1' });
        });

        observable.subscribe(params => {
            expect(params).toEqual({ param1: 'value1' });
            done();
        });
    });

    it('should set a single query parameter', () => {
        service.setParam('param1', 'value1');
        expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { param1: 'value1' },
            queryParamsHandling: 'merge',
        });
    });

    it('should set multiple query parameters', () => {
        service.setParams({ param1: 'value1', param2: 'value2' });
        expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { param1: 'value1', param2: 'value2' },
            queryParamsHandling: 'merge',
        });
    });

    it('should handle array query parameters', () => {
        service.setParam('param1', ['value1', 'value2']);
        expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { param1: ['value1', 'value2'] },
            queryParamsHandling: 'merge',
        });
    });

    it('should handle boolean query parameters', () => {
        service.setParam('param1', true);
        expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { param1: true },
            queryParamsHandling: 'merge',
        });
    });

    it('should handle number query parameters', () => {
        service.setParam('param1', 123);
        expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { param1: 123 },
            queryParamsHandling: 'merge',
        });
    });
});
