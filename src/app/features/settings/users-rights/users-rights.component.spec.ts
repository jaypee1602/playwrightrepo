import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UsersRightsComponent} from './users-rights.component';
import {MatButtonModule, MatIconModule, MatMenuModule, MatRadioModule, MatSelectModule} from '@angular/material';

describe('UsersComponent', () => {
  let component: UsersRightsComponent;
  let fixture: ComponentFixture<UsersRightsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UsersRightsComponent],
      imports: [
        MatMenuModule,
        MatIconModule,
        MatButtonModule,
        MatSelectModule,
        MatRadioModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UsersRightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
