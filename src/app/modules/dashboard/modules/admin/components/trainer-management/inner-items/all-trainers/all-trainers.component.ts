import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {InputText} from 'primeng/inputtext';
import {ButtonDirective} from 'primeng/button';
import {PrimeTemplate} from 'primeng/api';
import {CommonModule} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {Dialog} from 'primeng/dialog';
import {NewTrainerComponent} from './inner-items/new-trainer/new-trainer.component';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {ApplicationUserRoleService} from '../../../../../../../../services/user-role/application-user-role.service';
import {RequestApplicationRoleDTO} from '../../../../../../../../dto/request-application-role-dto';
import {MessageService} from 'primeng/api';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {TrainerToolBarComponent} from './inner-items/trainer-tool-bar/trainer-tool-bar.component';
import {AdminService} from '../../../../../../../../services/admin/admin.service';
import {TruncatePipe} from '../../../../../../../../pipe/truncate.pipe';
import {Tooltip} from 'primeng/tooltip';
import {InstructorService} from '../../../../../../../../services/trainer/instructor.service';
import {debounceTime, Observable} from 'rxjs';
import {AttachRoleToTrainerComponent} from './inner-items/attach-role-to-trainer/attach-role-to-trainer.component';
import {UpdateTrainerComponent} from './inner-items/update-trainer/update-trainer.component';
import {TrainerStetusComponent} from './inner-items/trainer-stetus/trainer-stetus.component';
import {ViewTrainerComponent} from './inner-items/view-trainer/view-trainer.component';
import {AssignCoursesComponent} from './inner-items/assign-courses/assign-courses.component';


@Component({
  selector: 'app-all-trainers',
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
    TrainerToolBarComponent,
    ReactiveFormsModule,
    AttachRoleToTrainerComponent,
    UpdateTrainerComponent,
    UpdateTrainerComponent,
    TrainerStetusComponent,
    ViewTrainerComponent,
    AssignCoursesComponent
  ],
  templateUrl: './all-trainers.component.html',
  standalone: true,
  styleUrl: './all-trainers.component.scss'
})
export class AllTrainersComponent implements OnInit {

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
  selectedUser: any;
  selectedAdminId = '';
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;

  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  constructor(
    private applicationUserRoleService: ApplicationUserRoleService,
    private messageService: MessageService,
    private adminService:AdminService,
    private instructorService:InstructorService
  ) {
  }

  ngOnInit() {
    this.getAlldata();
    this.form.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(data => {
        this.searchText = data.text;
        this.getAlldata();
        // console.log('call')
      });
  }

  getAlldata() {
    this.loading = true;
    this.instructorService.getAllInstructors(this.searchText, this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.trainers = response?.data?.dataList;
          // console.log('res',response)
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
    this.selectedUser = q ;

    setTimeout(() => {
      this.visibleViewUserDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);

  }

  assignCourses(q:any){
    this.selectedUser = q ;

    setTimeout(() => {
      this.visibleAssignCoursesDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);

  }


  updateUser(user: any) {
    // console.log('update trainer:', user?.applicationUser);
    this.selectedUser = user?.applicationUser;
    setTimeout(() => {
      this.visibleEditRoleDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  onUpdateUserDialogHide() {
    if (this.updateTrainerComponent) {
      this.updateTrainerComponent.resetForm();
      // console.log('update hide')
    }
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

}
