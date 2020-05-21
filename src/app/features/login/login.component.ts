import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {loginStart} from '@app/core/store/auth/auth.actions';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';
import {EMAIL_PATTERN} from '@app/constants';

@Component({
  selector: 'do-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginFormGroup: FormGroup;
  errorMessage$: Observable<string>;

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.errorMessage$ = store.select(AuthSelectors.errorMessage);
  }

  ngOnInit() {
    this.loginFormGroup = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
      password: ['', Validators.required]
    });
  }

  login() {
    this.store.dispatch(loginStart({
      email: this.loginFormGroup.get('email').value,
      password: this.loginFormGroup.get('password').value
    }));
  }

}
