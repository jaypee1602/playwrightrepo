import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {User} from '@app/core/models';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {combineLatest, Subscription} from 'rxjs';
import {startWith, switchMap} from 'rxjs/operators';
import {getUsersNameExists} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {EMAIL_PATTERN} from '@app/constants';

@Component({
  selector: 'do-upsert-user',
  templateUrl: './upsert-user.component.html',
  styleUrls: ['./upsert-user.component.scss']
})
export class UpsertUserComponent implements OnInit, OnDestroy {

  formGroup: FormGroup;
  isNameExist = false;
  _user: User;
  _users: User[];
  filteredUsers: User[];

  private subscription: Subscription = new Subscription();

  @Input() isLoading: boolean;

  @Input() set user(user: User) {
    this.formGroup.reset();
    this.formGroup.controls.password.clearValidators();
    this._user = user;
    if (user) {
      this.formGroup.patchValue(user);
      this.filteredUsers = this._users && this._users.filter(item => item.id !== this._user.id);
    }
  }

  @Input() set users(users) {
    if (users) {
      this._users = users;
      this.filteredUsers = this._user ? this.filteredUsers : this._users;
    }
  }

  @Output() onUpsertUser = new EventEmitter<User>();
  @Output() onResetForm = new EventEmitter<User>();

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.formGroup = this.fb.group({
      id: [''],
      username: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
      copyRightsFromUserWithId: ['']
    });

    const nameExistsSubscription = combineLatest(
      this.formGroup.get('username').valueChanges,
      this.formGroup.get('id').valueChanges.pipe(startWith(this.formGroup.get('id').value))
    )
      .pipe(switchMap(([username, id]) => this.store.select(getUsersNameExists, {username, id})))
      .subscribe(result => this.isNameExist = result);
    this.subscription.add(nameExistsSubscription);
  }

  ngOnInit() {
  }

  get email() {
    return this.formGroup.get('email');
  }

  upsertUser() {
    this.onUpsertUser.emit(this.formGroup.value);
    this.resetForm();
  }

  resetForm() {
    this.formGroup.reset();
    this.onResetForm.emit();
    this._user = null;
    this.filteredUsers = this._users;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
