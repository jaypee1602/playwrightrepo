import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { pluck } from 'rxjs/operators';
import { InfoUnitFacadeService } from '../services/info-unit/info-unit-facade.service';

@Pipe({
  name: 'category',
})
export class CategoryPipe implements PipeTransform {
  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  public transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.infoUnitFacadeService.getInfoUnitById(id).pipe(pluck('category'));
  }
}
