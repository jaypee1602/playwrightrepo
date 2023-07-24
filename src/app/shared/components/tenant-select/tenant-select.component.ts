import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'do-tenant-select',
  templateUrl: './tenant-select.component.html',
  styleUrls: ['./tenant-select.component.scss'],
})
export class TenantSelectComponent {
  @Input() tenants: string[];

  @Input() selectedTenant: string;

  @Input() isMenuView = false;

  @Input() isExpansionPanelView = false;

  @Output() selectTenant = new EventEmitter<string>();

  onSelectTenant(tenant: string): void {
    this.selectTenant.emit(tenant);
  }
}
