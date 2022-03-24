import { Directive, HostBinding, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[avatar]',
})
export class AvatarColorDirective implements OnInit {
  avatarColors = [
    '#CC6666',
    '#FF8080',
    '#CC8A66',
    '#FFAC80',
    '#CCAC66',
    '#FFD780',
    '#6B998A',
    '#8FCCB9',
    '#6686CC',
    '#80A8FF',
    '#9E66CC',
    '#C680FF',
    '#CC668D',
    '#FE7FB0',
  ];

  @Input() avatar: string;

  @HostBinding('style.background') background;

  @HostBinding('style.color') color = 'white';

  ngOnInit(): void {
    this.background = this.generateAvatarColor(this.avatar);
  }

  private generateAvatarColor(userEmail: string) {
    let hash = 0;
    if (userEmail?.length === 0) return hash;
    for (let i = 0; i < userEmail?.length; i += 1) {
      // eslint-disable-next-line no-bitwise
      hash = userEmail.charCodeAt(i) + ((hash << 5) - hash);
      // eslint-disable-next-line no-bitwise
      hash &= hash;
    }
    hash = ((hash % this.avatarColors.length) + this.avatarColors.length) % this.avatarColors.length;
    return this.avatarColors[hash];
  }
}
