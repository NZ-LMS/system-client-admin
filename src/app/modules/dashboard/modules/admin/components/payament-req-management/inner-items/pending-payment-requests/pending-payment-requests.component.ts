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
import {TruncatePipe} from '../../../../../../../../pipe/truncate.pipe';
import {Tooltip} from 'primeng/tooltip';
import {InstructorService} from '../../../../../../../../services/trainer/instructor.service';
import {debounceTime, Observable} from 'rxjs';import {UpdateTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/update-trainer/update-trainer.component';
import {TrainerStetusComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/trainer-stetus/trainer-stetus.component';
import {TokenService} from '../../../../../../../../services/token.service';
import {
  ViewStudentCourseDataComponent
} from '../../../student-management/inner-items/all-students/inner-items/view-student-course-data/view-student-course-data.component';
import {ViewStudentComponent} from '../../../student-management/inner-items/all-students/inner-items/view-student/view-student.component';
import {AutoComplete} from 'primeng/autocomplete';
import {IconField} from 'primeng/iconfield';
import {NgxIntlTelInputModule} from 'ngx-intl-tel-input';
import {ManageCoursesComponent} from '../../../student-management/inner-items/all-students/inner-items/manage-courses/manage-courses.component';

import {PurchaseDetailService} from '../../../../../../../../services/purchase-details-service/purchase-detail.service';
import {CourseAccessComponent} from './inner-items/course-access/course-access.component';
import {ViewPaymentDataComponent} from './inner-items/view-payment-data/view-payment-data.component';

@Component({
  selector: 'app-pending-payment-requests',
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
    DeleteDialogContentComponent,
    TruncatePipe,
    Tooltip,
    ReactiveFormsModule,
    ViewStudentCourseDataComponent,
    ViewStudentComponent,
    AutoComplete,
    IconField,
    NgxIntlTelInputModule,
    ManageCoursesComponent,
    TrainerStetusComponent,
    CourseAccessComponent,
    ViewPaymentDataComponent
  ],
  templateUrl: './pending-payment-requests.component.html',
  styleUrl: './pending-payment-requests.component.scss',
  standalone:true

})
export class PendingPaymentRequestsComponent implements OnInit {

  @ViewChild(UpdateTrainerComponent)
  updateTrainerComponent!:UpdateTrainerComponent;

  allPurchaseDetails:any

  searchText: string = '';
  trainers: any[] = [];
  loading = false;
  visibleViewUserDialogBox: boolean = false;

  selectedUser: any;
  selectedAdminId = '';
  isAdmin = false;
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;

  coursePlaceholder: string = 'Select Course';
  allCourses: any[] = [];
  filteredCourses: any[] = [];
  selectedCourseId = '';


  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  form2: FormGroup = new FormGroup({
    text: new FormControl()
  });

  form3: FormGroup = new FormGroup({
    text: new FormControl()
  });

  constructor(
    private messageService: MessageService,
    private instructorService:InstructorService,
    private tokenService:TokenService,
    private fb: FormBuilder,


    private purchaseDetailService:PurchaseDetailService
  ) {


  }

  ngOnInit() {
    if( this.tokenService.isAdmin()){
      this.isAdmin = true;
    }

    // this.getAlldata();
    // this.getCourses()
    this.form.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(data => {
        this.searchText = data.text;
        // console.log('call')
      });


    this.purchaseDetails();
    console.log('1');
  }


  purchaseDetails(){
    this.loading = true;
   this.purchaseDetailService.getAllPendingSlipVerifiedData( this.searchText,0,10)
     .subscribe({
       next: (response) => {
         this.loading = false;
         console.log('data',response.data.dataList);
         this.totalRecords = response.data.count;
         this.allPurchaseDetails = response.data.dataList;
         console.log('name' , this.allPurchaseDetails[1].responseStudentDTO.email);


       },
       error: (error) => {
         this.loading = false
         console.error('error', error);
         this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
       }
     });
  }



  onPagination(event: any) {
    this.page = event.first / event.rows;
    this.size = event.rows;
    this.purchaseDetails();
  }

  reloadData() {
    this.trainers = [];
    this.purchaseDetails();
    this.searchText = "";
  }

  viewUser(q:any) {
    this.selectedUser = q;

    setTimeout(() => {
      this.visibleViewUserDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

}
