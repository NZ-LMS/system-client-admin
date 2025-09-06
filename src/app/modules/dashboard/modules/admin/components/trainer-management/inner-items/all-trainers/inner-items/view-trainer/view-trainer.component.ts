import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {InstructorService} from '../../../../../../../../../../services/trainer/instructor.service';
import {MessageService} from 'primeng/api';
import {NgForOf, NgIf} from '@angular/common';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-view-trainer',
  imports: [
    NgForOf,
    NgIf,
    DividerModule
  ],
  templateUrl: './view-trainer.component.html',
  styleUrl: './view-trainer.component.scss',
  standalone:true
})
export class ViewTrainerComponent implements OnInit , OnChanges{

  @Input() selectedUser:any;

  loading = false;
  trainerId = '';
  userData:any;

  constructor(
    private instructorService:InstructorService,
    private messageService:MessageService
  ) {
  }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser'] && changes['selectedUser'].currentValue) {
      // console.log('selected user is (onchnage)', this.selectedUser);
      this.trainerId =this.selectedUser?.propertyId;
      this.getInstructorById();
    }
  }

  getInstructorById(){
    if(this.trainerId){
      this.instructorService.getInstructorById(this.trainerId).subscribe({
        next: response => {
          this.loading = false;
          // console.log ('trainer data',response?.data);
          this.userData = response?.data;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
    }
  }
}
