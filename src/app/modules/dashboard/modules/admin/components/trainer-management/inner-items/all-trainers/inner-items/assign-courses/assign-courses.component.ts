import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  signal,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {AutoComplete} from "primeng/autocomplete";
import {ButtonDirective} from "primeng/button";
import {
    DeleteDialogContentComponent
} from "../../../../../../../../../../components/delete-dialog-content/delete-dialog-content.component";
import {Dialog} from "primeng/dialog";
import {IconField} from "primeng/iconfield";
import {
    IntakeStatusComponent
} from "../../../../../intake-management/inner-items/all-intakes/inner-items/intake-status/intake-status.component";
import {
    IntakeToolBarComponent
} from "../../../../../intake-management/inner-items/all-intakes/inner-items/intake-tool-bar/intake-tool-bar.component";
import {NgClass, NgIf} from "@angular/common";
import {NgxIntlTelInputModule} from "ngx-intl-tel-input";
import {NgxSkeletonLoaderComponent} from "ngx-skeleton-loader";
import {MessageService, PrimeTemplate} from "primeng/api";
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {TableModule} from "primeng/table";
import {Tooltip} from "primeng/tooltip";
import {TruncatePipe} from "../../../../../../../../../../pipe/truncate.pipe";
import {
    UpdateIntakeComponent
} from "../../../../../intake-management/inner-items/all-intakes/inner-items/update-intake/update-intake.component";
import {UpdateTrainerComponent} from "../update-trainer/update-trainer.component";
import {
    ViewIntakeComponent
} from "../../../../../intake-management/inner-items/all-intakes/inner-items/view-intake/view-intake.component";
import {
  CourseDeleteConfirmationDialogComponent
} from '../../../../../course-management/inner-items/all-courses/inner-items/course-delete-confirmation-dialog/course-delete-confirmation-dialog.component';
import {
  StageTabsComponent
} from '../../../../../course-management/inner-items/all-courses/inner-items/all-stages/inner-items/stage-tabs/stage-tabs.component';
import {CourseStageService} from '../../../../../../../../../../services/course-stage-service/course-stage.service';
import {IntakeService} from '../../../../../../../../../../services/intake/intake.service';
import {CourseService} from '../../../../../../../../../../services/course-service/course.service';
import {IntakeAssignationService} from '../../../../../../../../../../services/intake-assign/intake-assignation.service';


import {RequestInstructorIntakeAssignationDTO} from '../../../../../../../../../../dto/request-instructor-intake-assignation-dto';

@Component({
  selector: 'app-assign-courses',
  imports: [
    AutoComplete,
    // ButtonDirective,
    DeleteDialogContentComponent,
    Dialog,
    IconField,
    // IntakeStatusComponent,
    // IntakeToolBarComponent,
    NgIf,
    NgxIntlTelInputModule,
    NgxSkeletonLoaderComponent,
    PrimeTemplate,
    ReactiveFormsModule,
    TableModule,
    // Tooltip,
    TruncatePipe,
    UpdateIntakeComponent,
    UpdateTrainerComponent,
    ViewIntakeComponent,
    NgClass
  ],
  templateUrl: './assign-courses.component.html',
  styleUrl: './assign-courses.component.scss',
  standalone:true
})
export class AssignCoursesComponent implements OnInit , OnChanges {

  @Input() trainerData:any;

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
  selectedIntake: any;
  selectedAdminId = '';
  selectedCourseId = '';
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;

  firstCourseName = '';
  coursePlaceholder: string = 'Select Course';
  selectedInstructorId = '';
  filterId='';


  allCourses: any[] = [];
  filteredCourses: any[] = [];

  form: FormGroup = new FormGroup({
    text: new FormControl()
  });


  constructor(
    private messageService: MessageService,
    private intakeService:IntakeService,
    private courseService:CourseService,
    private fb: FormBuilder,
    private intakeAssignationService:IntakeAssignationService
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

    this.getCourses();
  }



  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trainerData'] && changes['trainerData'].currentValue) {
      // console.log('selected trainer is (onchnage)', this.trainerData);
      this.selectedInstructorId =  this.trainerData?.propertyId

      // console.log('tarineriD',this.selectedInstructorId);
      this.filterId = this.selectedInstructorId;
      this.getAlldata();
    }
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

    this.intakeService.getAllIntakes(this.selectedCourseId ,this.filterId , this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.trainers = response?.data?.dataList;
          // console.log('all intakes',response)
          this.totalRecords = response?.data?.count;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }

  filterByTrainer(){
    this.filterId = this.selectedInstructorId;
    this. getAlldata();
  }

  loadAllInteks(){
    this.filterId = "";
    this. getAlldata();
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

  updateIntake(intake: any) {
    // console.log('update intake:', intake);
    this.selectedIntake = intake;
    setTimeout(() => {
      this.visibleIntakeUpdateDialog = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  onUpdateUserDialogHide() {
    if (this.updateTrainerComponent) {
      this.updateTrainerComponent.resetForm();
      // console.log('update hide')
    }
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


  toggleIntakeUpdateDialog(){
    this.visibleIntakeUpdateDialog = !this.visibleIntakeUpdateDialog;
  }

  updatedIntake(){
    this.toggleIntakeUpdateDialog();
    this.getAlldata();
  }


  assignIntake(intake:any){
    const dto :RequestInstructorIntakeAssignationDTO = {
      // instructorId: this.trainerData?.applicationUser?.userId,
      instructorId: this.selectedInstructorId,
      intakeId: intake.propertyId,
    }

    // console.log("trainerdata",  this.trainerData);

    this.intakeAssignationService.assignIntakeToInstructor(dto)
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

  removeIntake(intake:any){
    this.intakeAssignationService.deleteAssignation(this.selectedInstructorId,intake.propertyId)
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


  isInstructorAssigned(q: any): boolean {
    return q.instructors.some((instructor: any) => instructor.instructorId === this.selectedInstructorId);
  }
}
