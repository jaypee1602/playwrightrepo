import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogState } from '@angular/material/dialog';
import { User } from '@app/shared/models';
import { ConfirmDialogService, UserService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { Observable, combineLatest, filter, map } from 'rxjs';
import { NewUserComponent } from './new-user/new-user.component';

@UntilDestroy()
@Component({
  selector: 'do-users-management',
  templateUrl: './users-management.component.html',
  styleUrls: ['./users-management.component.scss'],
})
export class UsersManagementComponent implements OnInit {
  public dialogRef: MatDialogRef<NewUserComponent>;

  public myUsers$: Observable<User[]> = this.userService.getUsersAsObservable();

  private selectUserRightsUpdatesSuccessfully$: Observable<boolean> = this.userService
    .selectUserRightsUpdatedSuccessfully()
    .pipe(map((updated: boolean) => updated));

  public isLoadingUsers$: Observable<boolean>;

  public displayedColumns: string[] = ['name', 'addDate', 'actions'];

  constructor(
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    combineLatest([this.myUsers$, this.selectUserRightsUpdatesSuccessfully$])
      .pipe(
        untilDestroyed(this),
        filter(() => this.dialogRef?.getState() === MatDialogState.OPEN),
      )
      .subscribe(() => {
        this.dialogRef?.close();
      });
  }

  onSelectUserForEdit(user: User): void {
    this.openAddUserComponent(user);
  }

  public openAddUserComponent(user?: User): void {
    this.dialogRef = this.dialog.open(NewUserComponent, {
      width: '520px',
      data: user,
    });
  }

  public archiveUser(id: number): void {
    this.confirmDialogService
      .open(
        this.translateService.instant('userRights.archiveUserAlert'),
        this.translateService.instant('financialAssets.archive'),
        undefined,
        'dialog-danger',
      )
      .subscribe((value) => {
        if (value) {
          this.userService.delete(id);
        }
      });
  }
}
