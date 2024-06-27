import { Directive, HostListener } from "@angular/core";
import { PositionService } from "@app/shared/services/local/position.service";

@Directive({
  selector: '[doCheckCanUseVAT]'
})
export class CheckCanUseVATDirective {
  constructor(private positionService: PositionService) { }
}

@HostListener('taxAccountChange', ['$event.target.value'])
onchange(event: any) {
  this.positionService.checkCanUseVAT(event);
}

