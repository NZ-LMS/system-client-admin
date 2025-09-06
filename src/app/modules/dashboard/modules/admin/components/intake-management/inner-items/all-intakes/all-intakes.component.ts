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
import {MessageService} from 'primeng/api';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {TrainerToolBarComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/trainer-tool-bar/trainer-tool-bar.component';
import {TruncatePipe} from '../../../../../../../../pipe/truncate.pipe';
import {Tooltip} from 'primeng/tooltip';
import {AttachRoleToTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/attach-role-to-trainer/attach-role-to-trainer.component';
import {UpdateTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/update-trainer/update-trainer.component';
import {TrainerStetusComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/trainer-stetus/trainer-stetus.component';
import {ViewTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/view-trainer/view-trainer.component';
import {AssignCoursesComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/assign-courses/assign-courses.component';
import {IntakeToolBarComponent} from './inner-items/intake-tool-bar/intake-tool-bar.component';
import {IntakeService} from '../../../../../../../../services/intake/intake.service';
import {IntakeStatusComponent} from './inner-items/intake-status/intake-status.component';
import {ViewIntakeComponent} from './inner-items/view-intake/view-intake.component';
import {NewIntakeComponent} from './inner-items/new-intake/new-intake.component';
import {UpdateIntakeComponent} from './inner-items/update-intake/update-intake.component';
import {CourseService} from '../../../../../../../../services/course-service/course.service';
import {AutoComplete} from 'primeng/autocomplete';
import {IconField} from 'primeng/iconfield';
import {NgxIntlTelInputModule} from 'ngx-intl-tel-input';
import {ManageInstalmentsComponent} from './inner-items/manage-instalments/manage-instalments.component';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-all-intakes',
  imports: [
    FormsModule,
    // InputText,
    ButtonDirective,
    PrimeTemplate,
    TableModule,
    CommonModule,
    TableModule,
    ButtonModule,
    Dialog,
    NgxSkeletonLoaderComponent,
    DeleteDialogContentComponent,
    TruncatePipe,
    Tooltip,
    // TrainerToolBarComponent,
    ReactiveFormsModule,
    // AttachRoleToTrainerComponent,
    // UpdateTrainerComponent,
    // UpdateTrainerComponent,
    // TrainerStetusComponent,
    // ViewTrainerComponent,
    // AssignCoursesComponent,
    IntakeToolBarComponent,
    IntakeStatusComponent,
    ViewIntakeComponent,
    // NewIntakeComponent,
    UpdateIntakeComponent,
    AutoComplete,
    IconField,
    NgxIntlTelInputModule,
    ManageInstalmentsComponent,
    RouterLink
  ],
  templateUrl: './all-intakes.component.html',
  styleUrl: './all-intakes.component.scss',
  standalone:true
})
export class AllIntakesComponent implements OnInit {

  @ViewChild(UpdateTrainerComponent)
  updateTrainerComponent!:UpdateTrainerComponent;

  searchText: string = '';
  trainers: any[] = [];
  loading = false;
  visibleEditRoleDialogBox: boolean = false;
  visibleDeleteRoleDialogBox: boolean = false;
  visibleViewUserDialogBox: boolean = false;
  visibleAttachRoleDialogBox: boolean = false;
  visibleIntakeUpdateDialog: boolean = false;
  visibleManageInstalmentDialog: boolean = false;
  selectedIntake: any;
  selectedAdminId = '';
  selectedCourseId = '';
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;
  firstCourseName = '';
  coursePlaceholder: string = 'Select Course';
  allCourses: any[] = [];
  filteredCourses: any[] = [];

  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  constructor(
    private messageService: MessageService,
    private intakeService:IntakeService,
    private courseService:CourseService,
    private fb: FormBuilder
  ) {

    // Initialize the form with a selectedCourse control
    this.form = this.fb.group({
      selectedCourse: [''] // Initialize with an empty string or a default value
    });

    // Subscribe to value changes of selectedCourse form control
    this.form.get('selectedCourse')?.valueChanges.subscribe((value) => {
      if (!value) {
        this.selectedCourseId = '';  // Reset the selectedCourseId when cleared
        // console.log('Course selection cleared');

        this.getAlldata();
      }
    });

    // Fetch courses
    this.getCourses();
  }

  ngOnInit() {
    this.getAlldata();
    this.getCourses();
  }

  getCourses() {
    this.courseService.getAll().subscribe({
      next: (response) => {
        this.allCourses = response?.data || [];
        // console.log('all courses', this.allCourses);
        this.filteredCourses = this.allCourses;
        this.firstCourseName = this.allCourses[0]?.name;
        this.coursePlaceholder = this.coursePlaceholder  ;
      },
      error: (error) => {
        console.error('error', error);
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

  filterCourses(event: any) {
    const query = event.query.toLowerCase();
    this.filteredCourses = this.allCourses.filter(course =>
      course.name.toLowerCase().includes(query)
    );

  }

  onCourseSelect(event: any) {
    const selectedCourse = event.value;
    // console.log('Selected course:', selectedCourse);
    this.selectedCourseId = selectedCourse?.propertyId;
    this.getAlldata();
  }

  // Method to reset the selected course
  resetCourse() {
    // Clear the form control value
    this.form.get('selectedCourse')?.setValue(null);

    // Optionally, clear the selectedCourseId or perform other actions
    this.selectedCourseId = '';

    this.getAlldata();
  }

  getAlldata() {
    this.loading = true;

    this.intakeService.getAllIntakes(this.selectedCourseId ,"  ", this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.trainers = response?.data?.dataList;
          // console.log('all intexs',response)
          this.totalRecords = response?.data?.count;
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
    this.selectedIntake = q ;

    setTimeout(() => {
      this.visibleViewUserDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);

  }


  deleteRoleDialogOpen(intake: any) {
    // console.log('Deleting question:', intake?.propertyId);
    this.visibleDeleteRoleDialogBox = true;
    this.selectedAdminId = intake?.propertyId;
  }

  deleteIntake() {
    this.intakeService.deleteIntake(this.selectedAdminId)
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


  closeAttachAndReload(){
    this.visibleAttachRoleDialogBox = false;
    this.reloadData();
  }

  updateIntake(intake: any) {
    // console.log('update intake:', intake);
    this.selectedIntake = intake;
    setTimeout(() => {
      this.visibleIntakeUpdateDialog = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  toggleIntakeUpdateDialog(){
    this.visibleIntakeUpdateDialog = !this.visibleIntakeUpdateDialog;
  }

  updatedIntake(){
    this.toggleIntakeUpdateDialog();
    this.getAlldata();
}

  manageInstalments(intake:any){
    // console.log('clicked')
    this.selectedIntake = intake;
    setTimeout(() => {
      this.visibleManageInstalmentDialog  = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  toggleManageInstalmentsDialog(){
    this.visibleManageInstalmentDialog = !this.visibleManageInstalmentDialog;
  }

}
