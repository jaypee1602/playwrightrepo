import { Component, OnInit } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { UsersState, getUsersAll } from '@app/store/entities/users';
import { Store } from '@ngrx/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { User } from '@app/shared/models';

@UntilDestroy()
@Component({
  selector: 'do-grant-user-access',
  templateUrl: './grant-user-access.component.html',
  styleUrls: ['./grant-user-access.component.scss'],
  standalone: true,
  imports: [SharedModule],
})
export class GrantUserAccessComponent implements OnInit {
  public users: User[] = [];

  constructor(private store: Store<UsersState>) {}

  ngOnInit(): void {
    this.store
      .select(getUsersAll)
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
      });
  }
}
