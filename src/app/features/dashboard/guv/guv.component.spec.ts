import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesTreeModule } from '@app/components/categories-tree/categories-tree.component.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';

import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { GuvComponent } from './guv.component';

describe('GuvComponent', () => {
  let component: GuvComponent;
  let fixture: ComponentFixture<GuvComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [GuvComponent],
        imports: [
          CardViewModule,
          RefObjectSelectModule,
          NoopAnimationsModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
          CategoriesTreeModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(GuvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
