import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FinancialAsset } from '@app/shared/models';

@Component({
  selector: 'do-financial-assets-image-cropper',
  templateUrl: './financial-assets-image-cropper.component.html',
  styleUrls: ['./financial-assets-image-cropper.component.scss'],
})
export class FinancialAssetsImageCropperComponent {
  @Output() public crop = new EventEmitter<{ event: ImageCroppedEvent }>();

  @Output() public closeDialog = new EventEmitter<void>();

  private cropped: ImageCroppedEvent;

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    public data: {
      profilePictureUrl: string | ArrayBuffer;
      selectedAsset: FinancialAsset;
      imageChangedEvent: GlobalEventHandlers;
    },
  ) {}

  imageCropped(event: ImageCroppedEvent) {
    this.cropped = event;
  }

  onCrop() {
    this.crop.emit({ event: this.cropped });
  }

  onClose() {
    this.closeDialog.emit();
  }
}
