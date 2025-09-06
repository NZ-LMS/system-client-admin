import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {InputText} from 'primeng/inputtext';
import {ButtonDirective} from 'primeng/button';
import {PrimeTemplate} from 'primeng/api';
import {CommonModule} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {Dialog} from 'primeng/dialog';
import {NewTrainerComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/new-trainer/new-trainer.component';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {ApplicationUserRoleService} from '../../../../../../../../services/user-role/application-user-role.service';
import {RequestApplicationRoleDTO} from '../../../../../../../../dto/request-application-role-dto';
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
import {AssignCoursesComponent} from '../../../trainer-management/inner-items/all-trainers/inner-items/assign-courses/assign-courses.component';
import {SuccessStoryService} from '../../../../../../../../services/success-story/success-story.service';
import {DropdownModule} from 'primeng/dropdown';
import {ViewSuccessStoryComponent} from '../../../success-story-management/inner-items/view-success-story/view-success-story.component';
import {GetInTouchService} from '../../../../../../../../services/get-in-touch/get-in-touch.service';
import {ViewMailComponent} from '../view-mail/view-mail.component';
import {CheckUnseenMailsService} from '../../../../../../../../services/get-in-touch/check-unseen-mails.service';

@Component({
  selector: 'app-unseen-mails',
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
    // TrainerToolBarComponent,
    ReactiveFormsModule,
    // AttachRoleToTrainerComponent,
    // UpdateTrainerComponent,
    // UpdateTrainerComponent,
    // TrainerStetusComponent,
    // ViewTrainerComponent,
    // AssignCoursesComponent,
    DropdownModule,
    // ViewSuccessStoryComponent,
    ViewMailComponent
  ],
  templateUrl: './unseen-mails.component.html',
  styleUrl: './unseen-mails.component.scss',
  standalone:true
})
export class UnseenMailsComponent implements OnInit {

  @ViewChild(UpdateTrainerComponent)
  updateTrainerComponent!:UpdateTrainerComponent;

  searchText: string = '';
  stories: any[] = [];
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

  statusOptions = [
    { label: 'UNSEEN', value: 'UNSEEN'},
    { label: ' SEEN', value: ' SEEN'},
  ];


  constructor(
    private messageService: MessageService,
    private successStoryService:SuccessStoryService,
    private getInTouchService:GetInTouchService,
    private checkUnseenMailsService:CheckUnseenMailsService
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

  onStatusChange(newStatus: string, assignment: any) {
    this.loading = true;

    this.getInTouchService.changeMessageStatus(assignment?.propertyId,newStatus  )
      .subscribe({
        next: response => {
          this.loading = false;
          this.getAlldata();
          this.checkUnseenMailsService.triggerEvent();
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }


  getAlldata() {
    this.loading = true;
    this.getInTouchService.getUnseenMessages(this.searchText, this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.stories = response?.data?.dataList;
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
    this.stories = [];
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
    this.getInTouchService.deleteMessage(this.selectedAdminId)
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

