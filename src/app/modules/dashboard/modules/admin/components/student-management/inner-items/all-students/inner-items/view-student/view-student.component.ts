import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {StudentService} from '../../../../../../../../../../services/student/student.service';
import {MessageService} from 'primeng/api';
import {NgForOf, NgIf} from '@angular/common';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-view-student',
  imports: [
    NgForOf,
    NgIf,
    DividerModule
  ],
  templateUrl: './view-student.component.html',
  styleUrl: './view-student.component.scss',
  standalone:true
})
export class ViewStudentComponent implements OnInit , OnChanges{

  @Input() selectedUser:any;

  loading = false;
  studentId = '';
  userData:any;

  constructor(
    private studentService:StudentService,
    private messageService:MessageService
  ) {
  }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser'] && changes['selectedUser'].currentValue) {
      // console.log('selected user is (onchnage)', this.selectedUser);
      this.studentId =this.selectedUser?.propertyId;
      this.getInstructorById();
    }
  }

  getInstructorById(){
    if(this.studentId){
      this.studentService.getStudentById(this.studentId).subscribe({
        next: response => {
          this.loading = false;
          // console.log ('student data',response?.data);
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
