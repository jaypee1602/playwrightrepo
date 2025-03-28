import { Component } from '@angular/core';
import { PartnerType } from '@app/shared/models';

@Component({
  selector: 'do-dashboard-ref-object',
  templateUrl: './dashboard-ref-object.component.html',
  styleUrls: ['./dashboard-ref-object.component.scss'],
})
export class DashboardRefObjectComponent {
  public partnerType = PartnerType;
}
