import { Component } from '@angular/core';
import { AuthFacadeService } from '../services/auth-facade.service';

@Component({
  selector: 'do-session',
  templateUrl: './session.component.html',
  styleUrls: ['./session.component.scss'],
})
export class SessionComponent {
  constructor(private authFacadeService: AuthFacadeService) {}

  public endSession(): void {
    this.authFacadeService.logoutUser();
  }
}
