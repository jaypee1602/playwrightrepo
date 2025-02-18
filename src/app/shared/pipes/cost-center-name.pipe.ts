import { Pipe, PipeTransform } from '@angular/core';
import { CostCenter } from '@app/shared/models';

/**
 * Pipe to transform a cost center ID into its corresponding name.
 * 
 * Usage:
 *   value | costCenterName:costCenters
 * 
 * Example:
 *   {{ 1 | costCenterName:costCenters }}
 *   Formats to: 'Cost Center Name'
 * 
 * @param id - The ID of the cost center.
 * @param costCenters - The array of cost centers.
 * @returns The name of the cost center or null if not found.
 */
@Pipe({
  name: 'costCenterName',
})
export class CostCenterNamePipe implements PipeTransform {
  transform(id: number, costCenters: CostCenter[]): string {
    if (!id && costCenters && !costCenters.length) {
      return null;
    }
    
    const costCenter = costCenters?.find((item) => item.id === +id);
    return costCenter?.name;
  }
}
