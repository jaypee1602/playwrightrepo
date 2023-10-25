import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { routesList } from '@app/shared/constants';
import { User } from '@app/shared/models';

@Component({
  selector: 'do-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  routesList = routesList;

  @Input() user: User;

  @Output() logout = new EventEmitter();

  // Variables for testing
  selectedLanguage = { code: 'de', name: 'German' };

  languages = [
    { code: 'de', name: 'German' },
    { code: 'en', name: 'English' },
  ];
  //

  constructor(private cd: ChangeDetectorRef) {}

  onLanguageSelect(language: any) {
    this.selectedLanguage = language;
    this.cd.detectChanges();
  }

  onLogout(): void {
    this.logout.emit();
  }
}
