import { Component, Input, SecurityContext } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { EN16931Invoice } from '@app/shared/grapql/graphql-types';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'do-file-xml-preview',
  templateUrl: './file-xml-preview.component.html',
  styleUrls: ['./file-xml-preview.component.scss'],
  standalone: true,
  imports: [TranslateModule, PipesModule, DatePipe],
})
export class FileXmlPreviewComponent {
  cleanUrl: SafeUrl;

  @Input() fileXML: EN16931Invoice;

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
