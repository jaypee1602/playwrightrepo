import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentsModule } from '../components.module';
import { ButtonComponent } from './button.component';

class FakeLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<any> {
    return of({ KEY: 'Fake translation' });
  }
}

describe('ButtonComponent', () => {
  const createComponent = createComponentFactory({
    component: ButtonComponent,
    imports: [
      ComponentsModule,
      HttpClientTestingModule,
      TranslateModule.forRoot({
        loader: { provide: TranslateLoader, useClass: FakeLoader },
      }),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<ButtonComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

  it('should match snapshot with known type', () => {
    spectator.setInput('type', 'comment');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when disabled', () => {
    spectator.setInput('disabled', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should contain disabled button when disabled', () => {
    spectator.setInput('disabled', true);
    expect('button').toBeDisabled();
  });

  it('should match snapshot color param passed', () => {
    spectator.setInput('color', 'accent');
    expect(spectator.fixture).toMatchSnapshot();
  });
});
