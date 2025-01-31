import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { routesList } from '@app/shared/constants';
import { STORED_LANGUAGE } from '@app/shared/constants/store.constants';
import { User } from '@app/shared/models';
import { LocalStoreService } from '@app/shared/services/local';
import { TranslateService } from '@ngx-translate/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'do-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  routesList = routesList;

  @Input() user: User;

  @Output() logout = new EventEmitter();

  selectedLanguage: { code: string; name: string };

  languages = [
    {
      code: 'de',
      name: this.translate.instant('languages.german'),
      flagSrc: '../../../../../assets/flags/de.png',
    },
    {
      code: 'en',
      name: this.translate.instant('languages.english'),
      flagSrc: '../../../../../assets/flags/en.png',
    },
  ];

  constructor(
    private storeService: LocalStoreService,
    private translate: TranslateService,
  ) {}

  ngOnInit() {
    if (this.storeService.getPersisted(STORED_LANGUAGE)) {
      this.selectedLanguage = this.languages.find(
        (lang) => lang.code === this.storeService.getPersisted(STORED_LANGUAGE),
      );
    } else {
      this.storeService.persist(STORED_LANGUAGE, this.languages[0].code);
      // eslint-disable-next-line prefer-destructuring
      this.selectedLanguage = this.languages[0];
    }
  }

  onLanguageSelect(language: { code: string; name: string }) {
    this.storeService.persist(STORED_LANGUAGE, language.code);
    this.selectedLanguage = language;
    location.reload();
  }

  onLogout(): void {
    this.logout.emit();
  }

  public generateKeycloakPasswordManagementUrl(): string {
    return `${environment.keycloak.keycloakBaseUrl}/realms/master/account/#/security/signingin`;
  }
}
