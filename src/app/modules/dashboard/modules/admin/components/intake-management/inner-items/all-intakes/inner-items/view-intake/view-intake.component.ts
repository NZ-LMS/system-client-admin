import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {MessageService} from 'primeng/api';
import {NgForOf, NgIf} from '@angular/common';
import { DividerModule } from 'primeng/divider';
import {IntakeService} from '../../../../../../../../../../services/intake/intake.service';


@Component({
  selector: 'app-view-intake',
  imports: [
    NgForOf,
    NgIf,
    DividerModule
  ],
  templateUrl: './view-intake.component.html',
  styleUrl: './view-intake.component.scss',
  standalone:true
})
export class ViewIntakeComponent implements OnInit , OnChanges{

  @Input() selectedUser:any;

  loading = false;
  intakeId = '';
  intakeData:any;

  constructor(
    private messageService:MessageService,
    private intakeService:IntakeService
  ) {
  }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser'] && changes['selectedUser'].currentValue) {
      // console.log('selected user is (onchnage)', this.selectedUser);
      this.intakeId =this.selectedUser?.propertyId;
      this.getInstructorById();
    }
  }

  getInstructorById(){
    if(this.intakeId){

      this.intakeService.getIntakeById(this.intakeId).subscribe({
        next: response => {
          this.loading = false;
          // console.log('res',response?.data);
          this.intakeData = response?.data;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
    }
  }
}

