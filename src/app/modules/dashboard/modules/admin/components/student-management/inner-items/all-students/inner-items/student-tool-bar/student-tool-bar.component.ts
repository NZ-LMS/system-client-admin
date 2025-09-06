import {Component, EventEmitter, Output, ViewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
// import {NewTrainerComponent} from '../new-trainer/new-trainer.component';
// import {TrainerViewLogComponent} from '../trainer-view-log/trainer-view-log.component';


@Component({
  selector: 'app-student-tool-bar',
  imports: [
    // Dialog,
    // NewTrainerComponent,
    // TrainerViewLogComponent
  ],
  templateUrl: './student-tool-bar.component.html',
  styleUrl: './student-tool-bar.component.scss',
  standalone:true
})
export class StudentToolBarComponent {
  @Output() reloadTable = new EventEmitter<void>();

  // @ViewChild(NewTrainerComponent)
  // newTrainerComponent!: NewTrainerComponent;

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

  // onCreateTrainerDialogHide(){
  //   if (this.newTrainerComponent) {
  //     this.newTrainerComponent.resetForm();
  //   }
  // }
}
