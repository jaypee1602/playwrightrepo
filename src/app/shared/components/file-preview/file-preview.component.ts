import { Component, Input, SecurityContext } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'do-file-preview',
  templateUrl: './file-preview.component.html',
  styleUrls: ['./file-preview.component.scss'],
})
export class FilePreviewComponent {
  cleanUrl: SafeUrl;

  @Input() set url(url: string) {
    if (url) {
      // Additional check to ensure the URL is safe to use
      const cleanUrl = this.sanitizer.sanitize(SecurityContext.URL, url);
      // Mark the URL safe to use in a resource URL context
      this.cleanUrl = this.sanitizer.bypassSecurityTrustResourceUrl(cleanUrl);
    }
  }

  constructor(private sanitizer: DomSanitizer) {}
}
