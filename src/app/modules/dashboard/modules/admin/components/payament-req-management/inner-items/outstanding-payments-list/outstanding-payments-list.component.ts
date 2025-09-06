import {Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {InputText} from 'primeng/inputtext';
import {ButtonDirective} from 'primeng/button';
import {PrimeTemplate} from 'primeng/api';
import {CommonModule} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {Dialog} from 'primeng/dialog';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {ApplicationUserRoleService} from '../../../../../../../../services/user-role/application-user-role.service';
import {MessageService} from 'primeng/api';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {TrainerToolBarComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/trainer-tool-bar/trainer-tool-bar.component';
import {AdminService} from '../../../../../../../../services/admin/admin.service';
import {TruncatePipe} from '../../../../../../../../pipe/truncate.pipe';
import {Tooltip} from 'primeng/tooltip';
import {InstructorService} from '../../../../../../../../services/trainer/instructor.service';
import {debounceTime, Observable} from 'rxjs';
import {AttachRoleToTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/attach-role-to-trainer/attach-role-to-trainer.component';
import {UpdateTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/update-trainer/update-trainer.component';
import {TrainerStetusComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/trainer-stetus/trainer-stetus.component';
import {ViewTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/view-trainer/view-trainer.component';
import {StudentToolBarComponent} from '../../../student-management/inner-items/all-students/inner-items/student-tool-bar/student-tool-bar.component';
import {StudentService} from '../../../../../../../../services/student/student.service';
import {TokenService} from '../../../../../../../../services/token.service';
import {Select} from 'primeng/select';
import {
  ViewStudentCourseDataComponent
} from '../../../student-management/inner-items/all-students/inner-items/view-student-course-data/view-student-course-data.component';
import {StudentStatusComponent} from '../../../student-management/inner-items/all-students/inner-items/student-status/student-status.component';
import {ViewStudentComponent} from '../../../student-management/inner-items/all-students/inner-items/view-student/view-student.component';
import {AutoComplete} from 'primeng/autocomplete';
import {IconField} from 'primeng/iconfield';
import {NgxIntlTelInputModule} from 'ngx-intl-tel-input';

import {CourseService} from '../../../../../../../../services/course-service/course.service';
import {IntakeService} from '../../../../../../../../services/intake/intake.service';
import {ManageCoursesComponent} from '../../../student-management/inner-items/all-students/inner-items/manage-courses/manage-courses.component';
import {PrograssSpinnerComponent} from '../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {EnrollmentService} from '../../../../../../../../services/enrollement/enrollment.service';

@Component({
  selector: 'app-outstanding-payments-list',
  imports: [
    FormsModule,
    InputText,
    ButtonDirective,
    PrimeTemplate,
    TableModule,
    CommonModule,
    TableModule,
    ButtonModule,
    Dialog,
    NgxSkeletonLoaderComponent,
    // DeleteDialogContentComponent,
    TruncatePipe,
    Tooltip,
    // TrainerToolBarComponent,
    ReactiveFormsModule,
    // AttachRoleToTrainerComponent,
    // UpdateTrainerComponent,
    // UpdateTrainerComponent,
    // TrainerStetusComponent,
    // ViewTrainerComponent,
    // StudentToolBarComponent,
    // Select,
    // ViewStudentCourseDataComponent,
    // StudentStatusComponent,
    ViewStudentComponent,
    // AutoComplete,
    // IconField,
    NgxIntlTelInputModule,
    ManageCoursesComponent,
    PrograssSpinnerComponent
  ],
  templateUrl: './outstanding-payments-list.component.html',
  styleUrl: './outstanding-payments-list.component.scss',
  standalone:true
})
export class OutstandingPaymentsListComponent implements OnInit {

  @ViewChild(UpdateTrainerComponent)
  updateTrainerComponent!:UpdateTrainerComponent;

  searchText: string = '';
  trainers: any[] = [];
  loading = false;
  visibleEditRoleDialogBox: boolean = false;
  visibleDeleteRoleDialogBox: boolean = false;
  visibleViewUserDialogBox: boolean = false;
  visibleAttachRoleDialogBox: boolean = false;
  visibleAssignCoursesDialogBox: boolean = false;
  visibleViewCourseDataDialogBox:boolean= false;
  selectedUser: any;
  access = false;
  selectedAdminId = '';
  isAdmin = false;
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;

  coursePlaceholder: string = 'Select Course';
  allCourses: any[] = [];
  filteredCourses: any[] = [];
  // firstCourseName = '';
  selectedCourseId = '';

  // intakePlaceholder: string = 'Select Intake';
  // allIntakes: any[] = [];
  // filteredIntakes: any[] = [];
  // firstIntakeName = '';
  // selectedIntakeId = '';

  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  // form2: FormGroup = new FormGroup({
  //   text: new FormControl()
  // });
  //
  // form3: FormGroup = new FormGroup({
  //   text: new FormControl()
  // });

  constructor(
    // private applicationUserRoleService: ApplicationUserRoleService,
    private messageService: MessageService,
    // private adminService:AdminService,
    private instructorService:InstructorService,
    private studentService:StudentService,
    private tokenService:TokenService,
    private enrollmentService:EnrollmentService
    // private courseService:CourseService,
    // private intakeService:IntakeService,
    // private fb: FormBuilder
  ) {

    // // Initialize the form with a selectedCourse control
    // this.form2 = this.fb.group({
    //   selectedCourse: [''] // Initialize with an empty string or a default value
    // });
    //
    // // Subscribe to value changes of selectedCourse form control
    // this.form2.get('selectedCourse')?.valueChanges.subscribe((value) => {
    //   if (!value) {
    //     this.selectedCourseId = '';  // Reset the selectedCourseId when cleared
    //     console.log('Course selection cleared');
    //
    //     this.getAlldata();
    //     this.getIntakes();
    //   }
    // });

    // Initialize the form with a selectedCourse control
    // this.form3 = this.fb.group({
    //   selectedIntake: [''] // Initialize with an empty string or a default value
    // });
    //
    // // Subscribe to value changes of selectedCourse form control
    // this.form3.get('selectedIntake')?.valueChanges.subscribe((value) => {
    //   if (!value) {
    //     this.selectedIntakeId = '';  // Reset the selectedCourseId when cleared
    //     console.log('Intake selection cleared');
    //
    //     this.getAlldata();
    //   }
    // });
  }

  ngOnInit() {
    if( this.tokenService.isAdmin()){
      this.isAdmin = true;
    }

    this.getAlldata();
    // this.getCourses()
    this.form.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(data => {
        this.searchText = data.text;
        this.getAlldata();
        // console.log('call')
      });
  }

  //GET all courses
  // getCourses() {
  //   this.courseService.getAll().subscribe({
  //     next: (response) => {
  //       this.allCourses = response?.data || [];
  //       console.log('all courses', this.allCourses);
  //       this.filteredCourses = this.allCourses;
  //       this.firstCourseName = this.allCourses[0]?.name;
  //       this.coursePlaceholder = this.coursePlaceholder;
  //     },
  //     error: (error) => {
  //       console.error('error', error);
  //       this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
  //     }
  //   });
  // }

  // filterCourses(event: any) {
  //   const query = event.query.toLowerCase();
  //   this.filteredCourses = this.allCourses.filter(course =>
  //     course.name.toLowerCase().includes(query)
  //   );
  // }

  // onCourseSelect(event: any) {
  //   const selectedCourse = event.value;
  //   console.log('Selected course:', selectedCourse);
  //   this.selectedCourseId = selectedCourse?.propertyId;
  //   this.getAlldata();
  //   this.getIntakes();
  // }

  // Method to reset the selected course
  // resetCourse() {
  //   // Clear the form control value
  //   this.form2.get('selectedCourse')?.setValue(null);
  //
  //   // Optionally, clear the selectedCourseId or perform other actions
  //   this.selectedCourseId = '';
  //
  //   this.getAlldata();
  //   this.getIntakes();
  //
  // }

  // ---------intake
  // getIntakes() {
  //   this.intakeService.getAllIntakes(this.selectedCourseId, '', 0, 15).subscribe({
  //     next: (response) => {
  //       // Check if response.data is an object with dataList property
  //       if (response?.data && response.data.dataList && Array.isArray(response.data.dataList)) {
  //         this.allIntakes = response.data.dataList || [];
  //       } else {
  //         // If not properly structured, initialize as empty array
  //         this.allIntakes = [];
  //       }
  //       console.log('all intakes', response?.data);
  //       this.filteredIntakes = [...this.allIntakes]; // Create a new array
  //       this.firstIntakeName = this.allIntakes[0]?.name || '';
  //     },
  //     error: (error) => {
  //       console.error('error', error);
  //       this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
  //     }
  //   });
  // }

  // filterIntakes(event: any) {
  //   const query = event.query.toLowerCase();
  //   // Ensure allIntakes is an array before filtering
  //   if (Array.isArray(this.allIntakes)) {
  //     this.filteredIntakes = this.allIntakes.filter(intake =>
  //       intake.name.toLowerCase().includes(query)
  //     );
  //   } else {
  //     this.filteredIntakes = [];
  //   }
  // }

  // onIntakeSelect(event: any) {
  //   const selectedIntake = event.value;
  //   console.log('Selected intake:', selectedIntake);
  //   this.selectedIntakeId = selectedIntake?.propertyId;
  //   this.getAlldata();
  // }
  //
  // // Method to reset the selected intake
  // resetIntake() {
  //   // Clear the form control value
  //   this.form3.get('selectedIntake')?.setValue(null);
  //
  //   // Optionally, clear the selectedIntakeId or perform other actions
  //   this.selectedIntakeId = '';
  //   this.filteredIntakes = [];
  //
  //   this.getAlldata();
  // }

  getAlldata() {
    this.loading = true;

    this.studentService.getNonPaidStudentsList(this.searchText, this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.trainers = response?.data?.dataList || [];
          // console.log('non paid list res', response);
          this.totalRecords = response?.data?.count;
          this.access = response?.data?.access;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }

  onPagination(event: any) {
    this.page = event.first / event.rows;
    this.size = event.rows;
    this.getAlldata();
  }

  reloadData() {
    this.visibleEditRoleDialogBox = false;
    this.trainers = [];
    this.getAlldata();
    this.searchText = "";
  }

  viewUser(q:any) {
    this.selectedUser = q;

    setTimeout(() => {
      this.visibleViewUserDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  assignCourses(q:any){
    this.selectedUser = q;

    setTimeout(() => {
      this.visibleAssignCoursesDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  viewCourseData(user: any) {
    // console.log('view course data:', user);
    this.selectedUser = user;
    // console.log('user', user)
    setTimeout(() => {
      this.visibleViewCourseDataDialogBox = true;
    }, 150);
  }

  onviewCourseDataHide() {
    // if (this.updateTrainerComponent) {
    // this.updateTrainerComponent.resetForm();
    // console.log('view course data hide')
    // }
  }

  deleteRoleDialogOpen(trainer: any) {
    // console.log('Deleting question:', trainer?.propertyId);
    this.visibleDeleteRoleDialogBox = true;
    this.selectedAdminId = trainer?.propertyId;
  }

  deleteRole() {
    this.instructorService.deleteInstructor(this.selectedAdminId)
      .subscribe({
        next: response => {
          this.loading = false;
          // console.log('response', response.data)
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          this.visibleDeleteRoleDialogBox = false;
          this.reloadData();
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }

  canselDelete() {
    this.visibleDeleteRoleDialogBox = false;
  }

  attachRoles(user: any){
    this.selectedUser = user;
    this.visibleAttachRoleDialogBox = true;
  }

  closeAttachAndReload(){
    this.visibleAttachRoleDialogBox = false;
    this.reloadData();
  }


  changeAccess() {
    // console.log('change access')
    this.loading = true;
    this.enrollmentService.changeAllCourseAccessStatus(!this.access)
      .subscribe({
        next: response => {
          this.loading = false;
          this.getAlldata()
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });

  }
}
