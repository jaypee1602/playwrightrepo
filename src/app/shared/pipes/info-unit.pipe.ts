import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { InformationUnit } from '@app/core/models';
import { InfoUnitFacadeService } from '../services/info-unit/info-unit-facade.service';

@Pipe({
  name: 'infoUnit',
})
export class InfoUnitPipe implements PipeTransform {
  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  public transform(id: number): Observable<InformationUnit> {
    if (!id) {
      return null;
    }
    return this.infoUnitFacadeService.getInfoUnitById(id);
  }
}
