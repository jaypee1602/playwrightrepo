import { Component, EventEmitter, input, Output, signal, ViewChild } from '@angular/core';
import { PageInfo, PartnerEdge } from '@app/shared/grapql/graphql-types';
import { PartnerGraphqlService } from '@app/shared/services/graphql/partner.graphql.service';
import { MatSelect } from '@angular/material/select';
import { debounceTime, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners-select-v2',
  templateUrl: './partners-select-v2.component.html',
  styleUrls: ['./partners-select-v2.component.scss'],
})
export class PartnersSelectV2Component {
  public partnersEdges = signal<PartnerEdge[]>([]);

  private pageInfo: PageInfo;

  private searchSubject: Subject<string> = new Subject();

  private filter: string;

  @ViewChild('partnerSelect', { static: false }) partnerSelect: MatSelect;

  @Output() selectedPartner = new EventEmitter<string[]>();

  public selectedPartners = input([]);

  constructor(private partnerGraphqlService: PartnerGraphqlService) {
    this.getPartners(null);
    this.searchSubject.pipe(untilDestroyed(this), debounceTime(300)).subscribe((value) => {
      this.filter = value === '' ? null : value;
      this.partnersEdges.update(() => []);
      this.getPartners(null);
    });
  }

  getPartners(cursor) {
    this.partnerGraphqlService
      .loadPartners({
        company: this.filter,
        pageContext: {
          cursor,
          pageSize: 20,
        },
      })
      .subscribe((partners) => {
        this.partnersEdges.update((values) => {
          return [...values, ...partners.edges];
        });
        this.pageInfo = partners.pageInfo;
      });
  }

  onKey(value) {
    this.searchSubject.next(value);
  }

  onOpenedChange($event: boolean, partnerSelect: string) {
    if ($event) {
      this[partnerSelect].panel.nativeElement.addEventListener('scroll', () => {
        if (
          this[partnerSelect].panel.nativeElement.scrollTop ===
          this[partnerSelect].panel.nativeElement.scrollHeight -
            this[partnerSelect].panel.nativeElement.offsetHeight
        ) {
          if (this.pageInfo.hasNextPage) {
            this.getPartners(this.partnersEdges().slice(-1)[0].cursor);
          }
        }
      });
    }
  }

  open() {
    this.partnerSelect.open();
  }

  partnerFilter(value: string[]) {
    this.selectedPartner.emit(value);
  }
}
