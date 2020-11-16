import {Pipe, PipeTransform} from '@angular/core';
import {CostCenter} from '@app/core/models';


@Pipe({
  name: 'costCenterName',
})

export class CostCenterNamePipe implements PipeTransform {

  constructor() {
  }

  transform(id: number, costCenters: CostCenter[]): string {
    if (!id && costCenters && !costCenters.length) {
      return null;
    }
    const costCenter = costCenters && costCenters.find(item => item.id === id);
    return costCenter && costCenter.name;
  }
}
