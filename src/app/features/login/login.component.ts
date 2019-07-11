import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '../../core/store';
import { loginStart } from '../../core/store/auth/auth.actions';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginFormGroup: FormGroup;
  errorMessage$: Observable<string>

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.errorMessage$ = store.select(AuthSelectors.errorMessage);
  }

  ngOnInit() {
    this.loginFormGroup = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login() {
    this.store.dispatch(loginStart({
      username: this.loginFormGroup.get('username').value,
      password: this.loginFormGroup.get('password').value
    }));
  }

}
