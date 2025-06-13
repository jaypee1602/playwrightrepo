import { Component, OnDestroy, OnInit, Type } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TealUIModalService } from './modal.service';
import { TealUIModalContentComponent } from './modal-content.interface';

/**
 * Component that handles the route for opening a modal.
 * It uses Angular's router to navigate to the modal route and opens the modal with the specified component and data.
 * @example
 * ```typescript
 * {
 * path: 'edit/:id',
 *  component: ModalRouteComponent,
 *  data: {
 *    component: MyFormModalComponent,
 *    modalData: {
 *      title: 'Edit',
 *      submitLabel: 'Save'
 *    }
 *  }
 * }
 * ```
 */
@Component({
  standalone: true,
  selector: 'tealui-modal-route',
  template: '',
})
export class ModalRouteComponent<ContentComponent extends TealUIModalContentComponent<unknown>>
  implements OnInit, OnDestroy
{
  private hasOpened = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private modalService: TealUIModalService,
  ) {}

  ngOnInit(): void {
    if (this.hasOpened) return;

    const component = this.route.snapshot.data['component'] as Type<ContentComponent>;
    const modalData = this.route.snapshot.data['modalData'] || {};

    this.hasOpened = true;

    this.modalService
      .open(component, modalData)
      .then((result) => {
        this.navigate(result);
      })
      .catch(() => {
        this.navigate(undefined);
      });
  }

  private navigate(changed: unknown | undefined) {
    const queryParams = {
      ...this.route.snapshot.queryParams,
      edit: undefined,
    };

    this.router.navigate(['../'], {
      relativeTo: this.route,
      queryParams,
      state: { changed },
    });
  }

  ngOnDestroy(): void {
    this.modalService.close();
    this.hasOpened = false;
  }
}
