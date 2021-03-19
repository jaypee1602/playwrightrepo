import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'do-tenant-select',
  templateUrl: './tenant-select.component.html',
})
export class TenantSelectComponent {
  @Input() tenants: string[];

  @Input() selectedTenant: string;

  @Output() onSelectTenant = new EventEmitter<string>();

  selectTenant(tenant: string) {
    this.onSelectTenant.emit(tenant);
  }
}
