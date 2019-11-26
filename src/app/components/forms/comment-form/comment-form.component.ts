import {Component, EventEmitter, Input, Output, HostListener} from '@angular/core';

@Component({
  selector: 'do-comment-form',
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.scss']
})
export class CommentFormComponent {

  note = '';

  @Input() title: string;
  @Input() isSending = false;
  @Output() commentSubmit = new EventEmitter();

  @HostListener('keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    // handling send by Ctr+Enter and Cmd+Enter
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      this.send();
    }
  }

  constructor() {
  }

  reset() {
    this.note = '';
  }

  send() {
    if (this.note) {
      this.commentSubmit.emit(this.note);
    }
  }
}
