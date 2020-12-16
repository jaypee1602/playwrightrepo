import {Component, Output, Inject, EventEmitter, ViewChild, ElementRef, Optional} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {Observable} from 'rxjs';
import Debounce from 'debounce-decorator';
import {UserService} from '@app/core/services/user.service';
import {CommentFormComponent} from '@app/components/forms/comment-form/comment-form.component';
import {InformationUnitComment, User} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

declare interface DialogData {
  comments$: Observable<InformationUnitComment[]>;
  isBusy$: Observable<boolean>;
  isCreating$: Observable<boolean>;
}

@UntilDestroy()
@Component({
  selector: 'do-comment-dialog',
  templateUrl: './comment-dialog.component.html',
  styleUrls: ['./comment-dialog.component.scss']
})
export class CommentDialogComponent {

  comments: InformationUnitComment[] = [];
  users: User[] = [];
  usersById: { [key: number]: User } = {};
  myUser$: Observable<User>;
  isBusy$: Observable<boolean>;

  private isSending = false;
  private preventScroll = false;

  @ViewChild(CommentFormComponent, { static: false }) input;
  @ViewChild('inner', { static: false }) innerContainer: ElementRef;

  @Output() saveClick = new EventEmitter<string>();

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private readonly userService: UserService
  ) {
    this.myUser$ = this.userService.myUser$;
    if (data) {

      this.isBusy$ = data.isBusy$;

      data.comments$
        .pipe(untilDestroyed(this))
        .subscribe(comments => {
          this.comments = comments;
          this.scrollIntoView();
        });

      data.isCreating$
        .pipe(untilDestroyed(this))
        .subscribe(isSending => {
          if (this.isSending && !isSending) {
            this.input.reset();
            this.isSending = false;
          }
        });

      this.userService.user$
        .pipe(untilDestroyed(this))
        .subscribe(users => {
          this.scrollIntoView();
          this.users = users;
          this.usersById = users.reduce((acc, user: User) => {
            acc[user.id] = user;
            return acc;
          }, {});
        });

      this.userService.myUser$
        .pipe(untilDestroyed(this))
        .subscribe(user => {
          this.scrollIntoView();
        });
    }
  }

  onSave = (note) => {
    this.isSending = true;
    this.saveClick.emit(note);
  }

  @Debounce(200)
  scrollIntoView() {
    if (this.comments.length && this.innerContainer.nativeElement && !this.preventScroll) {
      const lastLi = this.innerContainer.nativeElement.querySelector('li:last-child');
      lastLi.scrollIntoView({ behavior: 'smooth' });
    }
    this.preventScroll = false;
  }
}
