import {Component, EventEmitter, Output, ViewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
// import {TrainerViewLogComponent} from '../trainer-view-log/trainer-view-log.component';
import {NewFaqComponent} from '../new-faq/new-faq.component';
import {NgClass, NgIf} from '@angular/common';

@Component({
  selector: 'app-faq-tool-bar',
  imports: [
    Dialog,
    NewFaqComponent,
    // NgIf,
    // NgClass
  ],
  templateUrl: './faq-tool-bar.component.html',
  styleUrl: './faq-tool-bar.component.scss',
  standalone:true
})
export class FaqToolBarComponent {
  @Output() reloadTable = new EventEmitter<void>();

  @ViewChild(NewFaqComponent)
  newFaqComponent!: NewFaqComponent;

  visiblefaqDialog: boolean = false;
  visibleTrainerLogDialog: boolean = false;

  toggleNewFaqDialog() {
    this.visiblefaqDialog = !this.visiblefaqDialog;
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
    this.visiblefaqDialog = false;
  }

  onCreateFaqDialogHide(){
    if (this.newFaqComponent) {
      this.newFaqComponent.resetForm();
    }
  }
}
