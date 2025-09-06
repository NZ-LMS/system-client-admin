import {Component, EventEmitter, Output, ViewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
// import {TrainerViewLogComponent} from '../trainer-view-log/trainer-view-log.component';
import {NewIntakeComponent} from '../new-intake/new-intake.component';
import {NgClass, NgIf} from '@angular/common';

@Component({
  selector: 'app-intake-tool-bar',
  imports: [
    // Dialog,
    NewIntakeComponent,
    NgIf,
    NgClass
  ],
  templateUrl: './intake-tool-bar.component.html',
  styleUrl: './intake-tool-bar.component.scss',
  standalone:true
})
export class IntakeToolBarComponent {
  @Output() reloadTable = new EventEmitter<void>();

  @ViewChild(NewIntakeComponent)
  newIntakeComponent!: NewIntakeComponent;

  visibleIntakeDialog: boolean = false;
  visibleTrainerLogDialog: boolean = false;

  toggleNewIntakeDialog() {
    this.visibleIntakeDialog = !this.visibleIntakeDialog;
  }

  showNewTrainerRefreshDialog(){
    this.reloadTable.emit();
    console.log('click')
  }

  showNewTrainerLogDialog() {
    this.visibleTrainerLogDialog = true;
  }

  submitNewUser(){
    this.reloadTable.emit();
    this.visibleIntakeDialog = false;
  }

  onCreateTrainerDialogHide(){
    if (this.newIntakeComponent) {
      this.newIntakeComponent.resetForm();
    }
  }
}
