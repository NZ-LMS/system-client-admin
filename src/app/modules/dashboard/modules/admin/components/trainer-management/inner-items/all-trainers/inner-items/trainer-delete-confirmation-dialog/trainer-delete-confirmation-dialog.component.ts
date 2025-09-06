import {Component, EventEmitter, Output} from '@angular/core';
import {Button} from 'primeng/button';
import {Dialog} from 'primeng/dialog';

@Component({
  selector: 'app-trainer-delete-confirm-dialog',
  imports: [
    Dialog
  ],
  templateUrl: './trainer-delete-confirmation-dialog.component.html',
  standalone: true,
  styleUrl: './trainer-delete-confirmation-dialog.component.scss'
})
export class TrainerDeleteConfirmationDialogComponent {
  visible: boolean = false;
  @Output() isYes = new EventEmitter();
  showDialog() {
    this.visible = true;
  }
  hideDialog(state:boolean){
    this.visible = false
    this.isYes.emit(state)
  }
}
