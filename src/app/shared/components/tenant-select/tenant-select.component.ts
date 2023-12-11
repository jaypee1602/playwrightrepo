import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { WorkspaceModel } from '@app/shared/models/workspace.model';

@Component({
  selector: 'do-tenant-select',
  templateUrl: './tenant-select.component.html',
  styleUrls: ['./tenant-select.component.scss'],
})
export class TenantSelectComponent implements OnChanges {
  @Input() tenants: WorkspaceModel[];

  @Input() selectedTenantKey: string;

  @Input() isMenuView = false;

  @Input() isExpansionPanelView = false;

  @Output() selectTenant = new EventEmitter<WorkspaceModel>();

  selectedTenant: WorkspaceModel;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.selectedTenantKey && changes.tenants) {
      this.selectedTenant = changes.tenants.currentValue.find(
        (tenant) => tenant.dnsName === changes.selectedTenantKey.currentValue,
      );
    }
  }

  onSelectTenant(tenant: WorkspaceModel): void {
    this.selectTenant.emit(tenant);
  }
}
