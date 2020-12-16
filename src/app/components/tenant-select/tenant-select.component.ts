import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-tenant-select',
  templateUrl: './tenant-select.component.html'
})
export class TenantSelectComponent implements OnInit {

  @Input() tenants: string[];
  @Input() selectedTenant: string;

  @Output() onSelectTenant = new EventEmitter<string>();

  constructor() {
  }

  ngOnInit() {
  }

  selectTenant(tenant: string) {
    this.onSelectTenant.emit(tenant);
  }
}
