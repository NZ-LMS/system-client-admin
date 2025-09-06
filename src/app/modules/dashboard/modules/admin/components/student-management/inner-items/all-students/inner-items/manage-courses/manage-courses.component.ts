import {Component, Input, OnChanges, SimpleChanges} from '@angular/core';
import {DashboardService} from '../../../../../../../../../../services/dashboard/dashboard.service';
import {TableModule} from 'primeng/table';
import {FormsModule} from '@angular/forms';
import {IntakeService} from '../../../../../../../../../../services/intake/intake.service';
import {ToggleSwitchModule} from 'primeng/toggleswitch';
import {EnrollmentService} from '../../../../../../../../../../services/enrollement/enrollment.service';
import {MessageService} from 'primeng/api';
import {StudentCourseStatusComponent} from './inner-items/student-course-status/student-course-status.component';

@Component({
  selector: 'app-manage-courses',
  imports: [
    TableModule,
    FormsModule,
    ToggleSwitchModule,
    StudentCourseStatusComponent
  ],
  templateUrl: './manage-courses.component.html',
  styleUrl: './manage-courses.component.scss',
  standalone: true
})
export class ManageCoursesComponent implements OnChanges {
  @Input() student: any;
  allCourses: any[] = [];

  constructor(
    private dashboardService: DashboardService,
    private intakeService: IntakeService,
    private enrollmentService:EnrollmentService,
    private messageService:MessageService
  ) {}

  getCourses(studentId: string) {
    this.intakeService.getAllIntakesForStudent('', studentId).subscribe({
      next: (response) => {
        // console.log('all enrolled intakes', response);
        this.allCourses = response?.data?.dataList || [];
      },
      error: (error) => {
        console.error('error', error);
        // this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

  reloadTable(){
    // console.log('reload');
    this.getCourses(this.student?.propertyId);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['student'] && changes['student'].currentValue) {
      // console.log('selected student is (onchange)', this.student);
      this.getCourses(this.student?.propertyId);
    }
  }


  onToggleChange(event: any, course: any) {
    // console.log('Toggle changed:', event);
    // console.log('Course data:', course);
    // console.log('New access value:', course.access);

    this.enrollmentService.changeCourseAccessStatus(this.student?.propertyId, course?.intake?.propertyId).subscribe({
      next: (response) => {
        this.getCourses(this.student?.propertyId);
        this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
      },
      error: (error) => {
        console.error('error', error);
        this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
      }

    });
    // Here you can implement your logic to save the changes
    // For example, call a service to update the course access in the backend
    // this.dashboardService.updateCourseAccess(course.id, course.access).subscribe(...);

  }}
