import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import { SettingsRefObjComponent } from './refObjects.component';
import { SettingsRefObjectsContainer } from './refObjects.container';
import { RefObjectNode } from './refObjectNode.component';
import { ButtonModule} from '@app/components/button/button.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule, MatCardModule, MatIconModule, MatInputModule, MatSelectModule} from '@angular/material';
import { NgxGraphModule } from '@swimlane/ngx-graph';

@NgModule({
  declarations: [
    SettingsRefObjComponent,
    SettingsRefObjectsContainer,
    RefObjectNode
  ],
  imports: [
    CommonModule,
    ButtonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    NgxGraphModule
  ],
  exports: [
    SettingsRefObjectsContainer
  ]
})
export class SettingsRefObjModule {
}
