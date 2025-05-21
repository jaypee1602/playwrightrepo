import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-remove-email-confirmation',
  template: '',
  standalone: true,
  imports: [],
})
export class RemoveEmailConfirmationComponent {
  public canSubmit = true;

  submit() {
    return true;
  }
}
