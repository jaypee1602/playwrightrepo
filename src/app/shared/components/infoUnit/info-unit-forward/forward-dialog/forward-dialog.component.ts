import { Component, Output, EventEmitter, Optional, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { User } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './forward-dialog.component.html',
  styleUrls: ['./forward-dialog.component.scss'],
})
export class ForwardDialogComponent implements OnInit {
  @Output() saveClick = new EventEmitter<{ commentText: string; processingUserIds: number[] }>();

  myUser$: Observable<User>;

  processingUserIds = [];

  commentText = '';

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    public selectedProcessingUserIds: number[],
    private readonly userService: UserService,
  ) {}

  public ngOnInit(): void {
    this.myUser$ = this.userService.myUser$;
  }

  public onSelectUsers(users: User[]): void {
    this.processingUserIds = users.map((user) => user.id);
  }

  public onCommentChange(commentText: string): void {
    this.commentText = commentText;
  }

  public onSave(): void {
    const { commentText, processingUserIds } = this;
    this.saveClick.emit({ commentText, processingUserIds });
  }
}
