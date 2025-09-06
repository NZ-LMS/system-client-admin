import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {ToggleSwitchModule} from 'primeng/toggleswitch';
import {TooltipModule} from 'primeng/tooltip';
import {TooltipDirective} from 'ngx-bootstrap/tooltip';
import {RouterLink} from '@angular/router';
import {LessonAssignmentService} from '../../../../../../../../services/assignment/lesson-assignment.service';
import {MessageService} from 'primeng/api';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {Dialog} from 'primeng/dialog';
import {NgxSkeletonLoaderComponent} from "ngx-skeleton-loader";
import {DropdownModule} from 'primeng/dropdown';

interface Assignment {
  assignmentNo: number;
  assignmentId: string;
  lesson: string;
  active: boolean;
}

@Component({
  selector: 'app-manage-assignments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    ToggleSwitchModule,
    TooltipModule,
    // TooltipDirective,
    RouterLink,
    DeleteDialogContentComponent,
    Dialog,
    NgxSkeletonLoaderComponent,
    DropdownModule
  ],
  templateUrl: './manage-assignments.component.html',
  styleUrls: ['./manage-assignments.component.scss']
})
export class ManageAssignmentsComponent implements OnInit,OnChanges {
  assignments: Assignment[] = [];
  toggleStates: boolean[] = [];
  @Input() lessonId!:any;
  @Input() intakeId!:any;
  loading = false;
  visibleDeleteAssignmentsDialogBox = false;
  selectedAssignment: any;
  assignmentsList: any;

  statusOptions = [
    { label: 'UPCOMING', value: 'UPCOMING' },
    { label: 'PENDING', value: 'PENDING' },
    { label: 'ACTIVATED', value: 'ACTIVATED' },
    { label: 'CLOSED', value: 'CLOSED' }
  ];

  constructor(
    private lessonAssignmentService: LessonAssignmentService,
    private messageService: MessageService
  ) {
  }

  ngOnInit() {

  }

  onStatusChange(newStatus: string, assignment: any) {
    this.loading = true;
    this.lessonAssignmentService.changeAssignmentStatus(newStatus ,assignment?.propertyId )
      .subscribe({
        next: response => {
          this.loading = false;
          this.loadAllAssignments();
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }


  ngOnChanges(changes: SimpleChanges) {
    if (changes['lessonId'] && this.lessonId !== ''){
      this.loadAllAssignments()
    }
  }


  // createAssignment(){
  //   if(this.assignmentId){
  //     this.loading = true;
  //     this.lessonAssignmentService.changeAssignmentStatus('PENDING' ,this.assignmentId )
  //       .subscribe({
  //         next: response => {
  //           this.loading = false;
  //           this.statusType = 'PENDING';
  //           this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
  //         },
  //         error: error => {
  //           this.loading = false;
  //           console.log('error', error)
  //           this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
  //         }
  //       });
  //   }
  //
  // }


  loadAllAssignments() {
    if (this.lessonId) {
      this.lessonAssignmentService.getAllAssignments(this.lessonId,this.intakeId, 0, 100)
        .subscribe({
          next: response => {
            this.loading = false;
            // console.log('all assignments', response)
            this.assignmentsList = response?.data?.dataList;
            // this.newSystemUserForm.reset();
            // this.createNewUser.emit();
            // this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          },
          error: error => {
            this.loading = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }
  }

  onToggleChange(checked: boolean, index: number) {
    this.assignments[index].active = checked;
    console.log(
      `Assignment ${this.assignments[index].assignmentId} is now`,
      checked ? 'Active' : 'Inactive'
    );
    // TODO: call backend API here if needed
  }

  viewAssignment(a: any) {
    console.log('Viewing assignment:', a);
    // TODO: open view dialog or navigate
  }



  deleteAssignment(a: any) {
    console.log('Deleting assignment:', a);
    this.selectedAssignment = a;
    this.visibleDeleteAssignmentsDialogBox = true;
  }

  canselDelete() {
    this.visibleDeleteAssignmentsDialogBox = !this.visibleDeleteAssignmentsDialogBox
  }

  deleteAss() {
    this.loading = true;

    this.lessonAssignmentService.deleteAssignment(this.selectedAssignment?.propertyId)
      .subscribe({
        next: response => {
          this.loading = false;
          this.visibleDeleteAssignmentsDialogBox = false;
          this.loadAllAssignments();
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }

  protected readonly btoa = btoa;
  protected readonly String = String;
}
