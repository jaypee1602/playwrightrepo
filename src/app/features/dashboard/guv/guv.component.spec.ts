import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {CategoriesTreeModule} from '../../../components/categories-tree/categories-tree.component.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

import {GuvComponent} from './guv.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('GuvComponent', () => {
  let component: GuvComponent;
  let fixture: ComponentFixture<GuvComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GuvComponent],
      imports: [
        CardViewModule,
        RefObjectSelectModule,
        NoopAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        CategoriesTreeModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
