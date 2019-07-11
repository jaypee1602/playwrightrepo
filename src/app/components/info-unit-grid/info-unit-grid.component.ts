import {
    Component,
    EventEmitter,
    Input,
    Output
} from "@angular/core";

import { InformationUnit } from '@app/core/models/informationUnit.model';

@Component({
    selector: "do-infounit-grid",
    templateUrl: "./info-unit-grid.component.html",
    styleUrls: ["./info-unit-grid.component.scss"]
})
export class InfoUnitGridComponent {
    @Input() informationUnits: InformationUnit[];
    @Input() selectedInformationUnit: InformationUnit;

    @Output() selectInfoUnit = new EventEmitter();
    @Output() previewMode = new EventEmitter();

    onInfoUnitSelect(infoUnit: InformationUnit){
        this.selectInfoUnit.emit(infoUnit);
    }
    onSetPreviewMode(infoUnit: InformationUnit){
        this.previewMode.emit(infoUnit);
    }
}
