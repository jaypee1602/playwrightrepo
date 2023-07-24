import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { User } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-pause-dialog',
  templateUrl: './pause-dialog.component.html',
  styleUrls: ['./pause-dialog.component.scss'],
})
export class PauseDialogComponent implements OnInit {
  myUser$: Observable<User>;

  commentText = '';

  @Output() saveClick = new EventEmitter<{ commentText: string }>();

  constructor(private readonly userService: UserService) {}

  public ngOnInit(): void {
    this.myUser$ = this.userService.myUser$;
  }

  public onCommentChange(commentText: string): void {
    this.commentText = commentText;
  }

  public onSave(): void {
    this.saveClick.emit({ commentText: this.commentText });
  }
}
