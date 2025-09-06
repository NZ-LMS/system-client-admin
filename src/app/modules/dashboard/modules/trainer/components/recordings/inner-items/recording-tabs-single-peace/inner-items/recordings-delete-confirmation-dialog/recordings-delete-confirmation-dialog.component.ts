import {Component, EventEmitter, Output} from '@angular/core';
import {Button} from 'primeng/button';
import {Dialog} from 'primeng/dialog';

@Component({
  selector: 'app-recordings-delete-confirmation-dialog',
  imports: [
    Dialog
  ],
  templateUrl: './recordings-delete-confirmation-dialog.component.html',
  standalone: true,
  styleUrl: './recordings-delete-confirmation-dialog.component.scss'
})
export class RecordingsDeleteConfirmationDialogComponent {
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
