import {Component, EventEmitter, Output, ViewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {NewTrainerComponent} from '../new-trainer/new-trainer.component';
import {TrainerViewLogComponent} from '../trainer-view-log/trainer-view-log.component';


@Component({
  selector: 'app-trainer-tool-bar',
  imports: [
    Dialog,
    NewTrainerComponent,
    TrainerViewLogComponent
  ],
  templateUrl: './trainer-tool-bar.component.html',
  standalone: true,
  styleUrl: './trainer-tool-bar.component.scss'
})
export class TrainerToolBarComponent {
  @Output() reloadTable = new EventEmitter<void>();

  @ViewChild(NewTrainerComponent)
  newTrainerComponent!: NewTrainerComponent;

  visibleTrainerDialog: boolean = false;
  visibleTrainerLogDialog: boolean = false;

  showNewTrainerDialog() {
    this.visibleTrainerDialog = true;
  }

  showNewTrainerRefreshDialog(){
    this.reloadTable.emit();
  }

  showNewTrainerLogDialog() {
    this.visibleTrainerLogDialog = true;
  }

  submitNewUser(){
    this.reloadTable.emit();
    this.visibleTrainerDialog = false;
  }

  onCreateTrainerDialogHide(){
    if (this.newTrainerComponent) {
      this.newTrainerComponent.resetForm();
    }
  }
}
