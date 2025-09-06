import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {Select} from 'primeng/select';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Divider} from 'primeng/divider';
import {ProgressBar} from 'primeng/progressbar';
import {NgForOf, NgIf} from '@angular/common';
import {
  ResultChartComponent
} from '../../../../../../../../components/dashboard-default/inner-items/result-chart/result-chart.component';
import {StudentAssignmentService} from '../../../../../../../../../../services/assignment/student-assignment.service';
import {IconField} from 'primeng/iconfield';
import {AutoComplete} from 'primeng/autocomplete';
import {DashboardService} from '../../../../../../../../../../services/dashboard/dashboard.service';
import {CourseContentTypeService} from '../../../../../../../../../../services/course-content-type-service/course-content-type.service';
import {TruncatePipe} from '../../../../../../../../../../pipe/truncate.pipe';

interface Program {
  name: string;
}

@Component({
  selector: 'app-view-student-course-data',
  imports: [
    // Select,
    FormsModule,
    // Divider,
    // ProgressBar,
    // NgForOf,
    // NgIf,
    // ResultChartComponent,
    IconField,
    AutoComplete,
    NgIf,
    ReactiveFormsModule,
    // TruncatePipe,
    NgForOf
  ],
  templateUrl: './view-student-course-data.component.html',
  styleUrl: './view-student-course-data.component.scss',
  standalone:true
})
export class ViewStudentCourseDataComponent implements OnInit , OnChanges{

  @Input() studentData:any
  programs: Program[] = [];
  selectedProgram: Program = { name: 'N5' };
  studentId = '';

  allCourses:any;
  filteredCourses:any;
  firstCourseName='';
  selectedCourseId = '';
  coursePlaceholder = 'Select Course';
  selectedIntakeId = '';



  typePlaceholder = 'Select Type';
  filteredTypes:any;
  allTypes:any;
  selectedTypeId='';
  firstTypeName = '';
  initialType:any;

  assData:any;

  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  form1: FormGroup = new FormGroup({
    text: new FormControl()
  });

  constructor(
    private studentAssignmentService:StudentAssignmentService,
    private fb: FormBuilder,
    private dashboardService:DashboardService,
    private courseContentTypeService:CourseContentTypeService

  ) {

    this.getContentTypes();

    // Initialize the form with a selectedCourse control
    this.form = this.fb.group({
      selectedCourse: [''] // Initialize with an empty string or a default value
    });

    this.form1 = this.fb.group({
      selectedType: [''] // Initialize with an empty string or a default value
    });

    // Subscribe to value changes of selectedCourse form control
    this.form.get('selectedCourse')?.valueChanges.subscribe((value) => {
      if (!value) {
        this.selectedCourseId = '';  // Reset the selectedCourseId when cleared
        // console.log('Course selection cleared');
        this.getCourses(this.studentId);
      }
    });

    // Subscribe to value changes of selectedCourse form control
    this.form1.get('selectedType')?.valueChanges.subscribe((value) => {
      if (!value) {
        this. selectedTypeId = '';  // Reset the selectedCourseId when cleared
        // console.log('Type selection cleared');
        this.getContentTypes();
      }
    });
  }

  getCourses(studentId:string) {
    this.dashboardService.getStudentEnrolledCourses(studentId).subscribe({
      next: (response) => {
        this.allCourses = response?.data || [];
        // console.log('all courses', this.allCourses);
        this.filteredCourses = this.allCourses;
        this.firstCourseName = this.allCourses[0]?.courseName;
        this.loadStudentAssData();
      },
      error: (error) => {
        console.error('error', error);
        // this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

  getContentTypes(){
    // console.log('content type loading');
    this.courseContentTypeService.getAllCourseContentTypes()
      .subscribe({
        next: (response) => {
          // console.log('content type response', response);
          this.allTypes = response?.data || [];
          this.filteredTypes = this.allTypes;
          this.initialType = this.allTypes[0];
          this.selectedTypeId = this.initialType?.propertyId;
          this.typePlaceholder = this.initialType?.courseContentType;
          this.loadStudentAssData();

          // console.log('initial Type',this.initialType);
          this.firstTypeName = this.filteredTypes[0]?.courseContentType;
        },
        error: (error) => {
          console.error('error', error);
          // this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
        }
      });
  }

  filterTypes(event: any) {
    const query = event.query.toLowerCase();
    this.filteredTypes = this.allTypes.filter(
      (course: { courseContentType: string }) =>
        course.courseContentType.toLowerCase().includes(query)
    );
  }

  filterCourses(event: any) {
    const query = event.query.toLowerCase();
    this.filteredCourses = this.allCourses.filter(
      (course: { courseName: string }) =>
        course.courseName.toLowerCase().includes(query)
    );
  }

  onCourseSelect(event: any) {
    const selectedCourse = event;
    this.selectedIntakeId = selectedCourse?.value?.intakeId;
    this.loadStudentAssData();
  }

  onTypeSelect(event: any) {
    const selectedType = event;
    this.selectedTypeId = selectedType?.value?.propertyId;
    this.loadStudentAssData();
  }

  resetCourse() {
    this.form.get('selectedCourse')?.setValue(null);
    this.selectedCourseId = '';
  }

  // resetType() {
  //   console.log('clicked reset');
  //   this.form.get('selectedType')?.setValue(null);
  //   this.selectedTypeId = '';
  //   this.typePlaceholder = 'Select Type';
  //   this.getContentTypes();
  // }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentData'] && changes['studentData'].currentValue) {
      // console.log('selected coursedata is (onchnage)', this.studentData);
      this.studentId = this.studentData.propertyId;
      this.getCourses(this.studentId);

    }
  }

  ngOnInit(): void {
  }

  loadStudentAssData(){
    // console.log('running ass data')
    this.studentAssignmentService.getAllCompletedAssignments(
      this.studentId,
      this.selectedIntakeId,
      this.selectedTypeId,
      0,100)
      .subscribe({
        next: (response) => {
          // console.log( 'ass data',  response);

          this.assData = response?.data?.dataList;
        },
        error: (error) => {
          console.error('error', error);
          // this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
        }
      });
  }

}
