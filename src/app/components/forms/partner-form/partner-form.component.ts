import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { startWith, map} from 'rxjs/operators';
import { ApiService } from '@app/core/services';

@Component({
  selector: 'do-partner-form',
  templateUrl: './partner-form.component.html',
  styleUrls: ['./partner-form.component.scss']
})
export class PartnerFormComponent implements OnInit {

  @Input()
  public formGroup: FormGroup;

  filteredPartners: any;

  partners = [{
    id: 16,
    name: 'Mainova',
    debtorAccount: null,
    creditorAccount: null,
    extra: {
      ort: '',
      website: '',
      strasse: '12345678',
      hausnummer: '',
      telefonnummer: '',
      kontaktperson: '',
      email: '',
      plz: ''
    },
    ort: '',
    website: '',
    strasse: '12345678',
    hausnummer: '',
    telefonnummer: '',
    kontaktperson: '',
    email: '',
    plz: ''
  }, {
    id: 18,
    name: 'Werbemayer',
    debtorAccount: null,
    creditorAccount: null,
    extra: {
      ort: 'München',
      website: 'www.werbemayer.de',
      strasse: 'Schönbaumallee',
      hausnummer: '22',
      telefonnummer: '+49 30 12345678',
      kontaktperson: 'Michael Mayer',
      email: 'Michael@werbemayer.de',
      plz: '80335'
    },
    ort: 'München',
    website: 'www.werbemayer.de',
    strasse: 'Schönbaumallee',
    hausnummer: '22',
    telefonnummer: '+49 30 12345678',
    kontaktperson: 'Michael Mayer',
    email: 'Michael@werbemayer.de',
    plz: '80335'
  }];


  constructor(private apiService: ApiService) {
    // this.partners = this.apiService.getPartners();
  }

  ngOnInit() {
    this.filteredPartners = this.formGroup.get('name').valueChanges
      .pipe(
        startWith(''),
        // map(value => value.name),
        // map(value => this._filter(value))
        map(value => typeof value === 'string' ? value : value.name),
        map(name => name ? this._filter(name) : this.partners.slice())
      );
  }

  private _filter(value: string) {
    return this.partners.filter(option => option.name.toLowerCase().includes(value.toLowerCase()));
  }

  displayFn(option?): string | undefined {
    return option ? option.name : undefined;
  }

  updateForm(option) {
    console.log(option);
    console.log(this.formGroup);
    // option.map(item => item.name ==)
    this.formGroup.patchValue(option);
  }

}
