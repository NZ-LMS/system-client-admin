import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
// import {InstructorService} from '../../../../../../../../../../services/trainer/instructor.service';
import {EnrollmentService} from '../../../../../../../../../../../../services/enrollement/enrollment.service';
import {MessageService} from 'primeng/api';

@Component({
  selector: 'app-student-course-status',
  imports: [FormsModule, ToggleSwitch],
  templateUrl: './student-course-status.component.html',
  styleUrl: './student-course-status.component.scss',
  standalone:true
})
export class StudentCourseStatusComponent implements OnInit{

  @Input() selectedCourse:any;
  @Output() reloadTable = new EventEmitter<void>();
  @Input() studentId = '';

  checked: boolean = false;

  constructor(
    private messageService:MessageService,
    private enrollmentService:EnrollmentService

  ) {
  }

  ngOnInit(): void {
    // console.log( 'selected course stetus' , this.selectedCourse )
    this.checked =  this.selectedCourse?.access
    ;
  }

  onToggleChange(){
    this.enrollmentService.changeCourseAccessStatus(this.studentId , this.selectedCourse?.intake?.propertyId
    ).subscribe({
      next: response => {
        this.reloadTable.emit();
        this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
      },
      error: error => {
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

}
