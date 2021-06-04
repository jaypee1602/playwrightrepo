import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'do-mapping-select',
  templateUrl: './mapping-select.component.html',
})
export class MappingSelectComponent {
  mappings = [
    {
      id: 1,
      name: 'some mapping',
      accountMappings: [
        {
          id: 1,
          externalAccountNumber: 1,
          externalAccountDescription: 'some text',
          bookingAccountId: 802,
        },
      ],
      costCenterMappings: [
        {
          id: 1,
          externalCostCenterName: 'Cost Center 1',
          externalCostCenterDescription: 'some text for cost1',
          costCenterId: 7,
        },
      ],
    },
    {
      id: 1,
      name: 'another mapping',
      accountMappings: [
        {
          id: 1,
          externalAccountNumber: 220,
          externalAccountDescription: 'another text',
          bookingAccountId: 802,
        },
      ],
      costCenterMappings: [
        {
          id: 1,
          externalCostCenterName: 'Cost Center 2',
          externalCostCenterDescription: 'some text for cost2',
          costCenterId: 1,
        },
      ],
    },

    {
      id: 1,
      name: 'full mapping',
      accountMappings: [
        {
          id: 1,
          externalAccountNumber: 1,
          externalAccountDescription: 'some text 1',
          bookingAccountId: 802,
        },
        {
          id: 2,
          externalAccountNumber: 220,
          externalAccountDescription: 'some text 2',
          bookingAccountId: 520,
        },
        {
          id: 3,
          externalAccountNumber: 3,
          externalAccountDescription: 'some text 3',
          bookingAccountId: 1020,
        },
        {
          id: 4,
          externalAccountNumber: 6413,
          externalAccountDescription: 'some text 4',
          bookingAccountId: 662,
        },
        {
          id: 5,
          externalAccountNumber: 500,
          externalAccountDescription: 'some text 5',
          bookingAccountId: 1329,
        },
      ],
      costCenterMappings: [
        {
          id: 1,
          externalCostCenterName: 'Cost Center 1',
          externalCostCenterDescription: 'some text for cost 1',
          costCenterId: 1,
        },
        {
          id: 2,
          externalCostCenterName: 'Cost Center 2',
          externalCostCenterDescription: 'some text for cost 2',
          costCenterId: 7,
        },
        {
          id: 3,
          externalCostCenterName: 'Cost Center 3',
          externalCostCenterDescription: 'some text for cost 3',
          costCenterId: 2,
        },
        {
          id: 4,
          externalCostCenterName: 'Cost Center 4',
          externalCostCenterDescription: 'some text for cost 4',
          costCenterId: 2,
        },
        {
          id: 5,
          externalCostCenterName: 'Cost Center 5',
          externalCostCenterDescription: 'some text for cost 5',
          costCenterId: 2,
        },
      ],
    },
  ];

  @Input() refObjectId: number;

  @Input() label: string;

  @Output() selectMapping = new EventEmitter();

  onSelectMapping(mapping) {
    this.selectMapping.emit(mapping);
  }
}
