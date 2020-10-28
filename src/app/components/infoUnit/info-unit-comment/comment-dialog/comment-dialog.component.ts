import { UserService } from '@app/core/services/user.service';
import {Component, OnDestroy, Output, Inject, EventEmitter, ViewChild, ElementRef, Optional} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Observable, Subscription } from 'rxjs';
import Debounce from 'debounce-decorator';
import {CommentFormComponent} from '@app/components/forms/comment-form/comment-form.component';
import {InformationUnitComment, User} from '@app/core/models';

declare interface DialogData {
  comments$: Observable<InformationUnitComment[]>;
  isBusy$: Observable<boolean>;
  isCreating$: Observable<boolean>;
}

@Component({
  selector: 'do-comment-dialog',
  templateUrl: './comment-dialog.component.html',
  styleUrls: ['./comment-dialog.component.scss']
})
export class CommentDialogComponent implements OnDestroy {

  comments: InformationUnitComment[] = [];
  users: User[] = [];
  usersById: { [key: number]: User } = {};
  myUser$: Observable<User>;
  isBusy$: Observable<boolean>;

  private subscriptions: Subscription[] = [];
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
      this.subscriptions = [

        data.comments$.subscribe(comments => {
          this.comments = comments;
          this.scrollIntoView();
        }),

        data.isCreating$.subscribe(isSending => {
          if (this.isSending && !isSending) {
            this.input.reset();
            this.isSending = false;
          }
        }),

        this.userService.user$.subscribe(users => {
          this.scrollIntoView();
          this.users = users;
          this.usersById = users.reduce((acc, user: User) => {
            acc[user.id] = user;
            return acc;
          }, {});
        }),

        this.userService.myUser$.subscribe(user => {
          this.scrollIntoView();
        }),
      ];
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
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
