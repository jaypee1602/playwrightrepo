import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormControl} from '@angular/forms';

@Component({
  selector: 'do-comment-form',
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.scss']
})
export class CommentFormComponent implements OnInit {

  note = new FormControl();

  @Input() title: string;

  @Output() onCommentChange = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
