import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
import {MessageService} from 'primeng/api';
import {IntakeService} from '../../../../../../../../../../services/intake/intake.service';

@Component({
  selector: 'app-intake-status',
  imports: [FormsModule, ToggleSwitch],
  templateUrl: './intake-status.component.html',
  styleUrl: './intake-status.component.scss',
  standalone:true
})
export class IntakeStatusComponent implements OnInit{

  @Input() selectedUser:any;
  @Output() reloadTable = new EventEmitter<void>();

  checked: boolean = false;

  constructor(
    private intakeService:IntakeService,
    private messageService:MessageService

  ) {
  }
  ngOnInit(): void {
    // console.log( 'selected User stetus' , this.selectedUser )
    this.checked = this.selectedUser?.activeStatus;
  }

  onToggleChange(){
    this.intakeService.changeIntakeStatus(this.selectedUser?.propertyId).subscribe({
      next: response => {
        this.reloadTable.emit();
        this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
      },
      error: error => {
        console.log(error)
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

}
