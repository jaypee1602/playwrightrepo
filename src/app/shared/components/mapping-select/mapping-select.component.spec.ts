import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { MappingSelectComponent } from './mapping-select.component';

describe('MappingSelectComponent', () => {
  let component: MappingSelectComponent;
  let fixture: ComponentFixture<MappingSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MappingSelectComponent],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MappingSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
