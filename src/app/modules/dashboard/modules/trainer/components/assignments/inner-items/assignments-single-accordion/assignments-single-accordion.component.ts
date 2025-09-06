import {Component, Input, OnChanges, OnInit, signal, SimpleChanges, ViewChild} from '@angular/core';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Tooltip} from 'primeng/tooltip';
import {Dialog} from 'primeng/dialog';
import {CreateAssignmentComponent} from '../create-assignment/create-assignment.component';
import {ManageAssignmentsComponent} from '../manage-assignments/manage-assignments.component';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
// import {Section} from '../assignments.model';


interface LessonRec {
  id: string,
  lessons: string,
  duration: string,
}

interface Stages {
  id: string,
  title: string,
  expanded: boolean
  lessons: LessonRec[]
}

interface Section {
  title: string,
  stages: Stages[]
}

@Component({
  selector: 'app-assignments-single-accordion',
  imports: [
    NgForOf,
    NgIf,
    TableModule,
    NgClass,
    Tooltip,
    Dialog,
    // CreateAssignmentComponent,
    ManageAssignmentsComponent,
    // RouterLink,
    NgxSkeletonLoaderComponent
  ],
  templateUrl: './assignments-single-accordion.component.html',
  styleUrl: './assignments-single-accordion.component.scss',
  standalone: true
})
export class AssignmentsSingleAccordionComponent implements OnChanges ,OnInit {
  @Input() accordions!: Section | null;
  isLoading = signal(false)
  @ViewChild(ManageAssignmentsComponent) manageAssignmentsComponent!: ManageAssignmentsComponent;
intakeId = signal('')
  lessonId = signal('')

  stateInfo = {
    STARTNOW: {actualText: 'STARTNOW', title: 'Start Now', color: '#EF4444'},
    COMPLETED: {actualText: 'COMPLETED', title: 'Completed', color: '#489C68'},
    FAILED: {actualText: 'FAILED', title: 'Failed', color: '#EF4444'}
  } as const;

  constructor(private _router: Router,private route:ActivatedRoute) {
    this.isLoading.set(true)
    this.route.queryParams.subscribe(data=>{
      this.intakeId.set(atob(data['intakeId']))
    })
  }

  toggleAccordion(index: number): void {
    if (this.accordions && this.accordions.stages && this.accordions.stages[index]) {
      this.accordions.stages[index].expanded = !this.accordions.stages[index].expanded;
      this.otherAccordionClose(index);
    }
  }

  otherAccordionClose(currentIndex: number) {
    if (this.accordions && this.accordions.stages) {
      for (let i = 0; i < this.accordions.stages.length; i++) {
        if (i !== currentIndex && this.accordions.stages[i]) {
          this.accordions.stages[i].expanded = false;
        }
      }
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['accordions']) {
      // console.log(this.accordions)
      this.isLoading.set(false)
    }
  }

  extractStateType(status: any): [title: string, color: string] {
    switch (status) {
      case this.stateInfo.STARTNOW.actualText:
        return [this.stateInfo.STARTNOW.title, this.stateInfo.STARTNOW.color];
      case this.stateInfo.COMPLETED.actualText:
        return [this.stateInfo.COMPLETED.title, this.stateInfo.COMPLETED.color];
      case this.stateInfo.FAILED.actualText:
        return [this.stateInfo.FAILED.title, this.stateInfo.FAILED.color];
      default:
        return ['Error', '#000'];
    }
  }

  redirectToQuestionForm(status: any, stageId: string, assignmentId: string) {
    if (status === this.stateInfo.STARTNOW.actualText) {
      this._router.navigate(['/lms/assignments/questions/context'], {
        queryParams: {
          // section: btoa(<string>this.accordions?.section),
          stageId: stageId,
          assignmentId: assignmentId
        }
      });
    }
  }


  visible: boolean = false;
  manageDialogVisible: boolean = false;

  showDialog() {
    this.visible = true;
  }

  showManageDialog(propertyId: any) {
    this.lessonId.set(propertyId)
    this.manageDialogVisible = true;
    // this.manageAssignmentsComponent.loadAllAssignments();
  }


  onHideDialog() {
    this.lessonId.set('')
  }

  ngOnInit(): void {
    // console.log(this.accordions) ;
  }


}
