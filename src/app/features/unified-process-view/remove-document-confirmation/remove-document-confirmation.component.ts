import { Component } from '@angular/core';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'do-remove-document-confirmation',
  templateUrl: './remove-document-confirmation.component.html',
  standalone: true,
  imports: [TranslateModule, PipesModule],
})
export class RemoveDocumentConfirmationComponent {
  public canSubmit = true;

  submit() {
    return true;
  }
}
