import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { MatchedComponent } from './matched.component';

const COMPONENTS_TO_EXPORT = [MatchedComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule],
})
export class MatchedModule {}
