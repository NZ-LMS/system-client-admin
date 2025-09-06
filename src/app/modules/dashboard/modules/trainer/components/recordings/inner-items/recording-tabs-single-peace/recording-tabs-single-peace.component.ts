import {Component, Input, OnChanges, OnInit, signal, SimpleChanges, ViewChild} from '@angular/core';
import {RecordingsComponent} from '../../recordings.component';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {TableModule} from 'primeng/table';
import {RecordingDialogComponent} from './inner-items/recording-dialog/recording-dialog.component';
import {TooltipDirective} from 'ngx-bootstrap/tooltip';
import {InputText} from 'primeng/inputtext';
import {Tooltip} from 'primeng/tooltip';
import {
  RecordingsDeleteConfirmationDialogComponent
} from './inner-items/recordings-delete-confirmation-dialog/recordings-delete-confirmation-dialog.component';
import {
  RecordingsCreateDialogComponent
} from './inner-items/recordings-create-dialog/recordings-create-dialog.component';
import {ButtonDirective} from "primeng/button";
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {ActivatedRoute} from '@angular/router';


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
  selector: 'app-recording-tabs-single-peace',
  imports: [
    NgForOf,
    NgIf,
    TableModule,
    NgClass,
    RecordingDialogComponent,
    Tooltip,
    RecordingsCreateDialogComponent,
    NgxSkeletonLoaderComponent,
  ],
  templateUrl: './recording-tabs-single-peace.component.html',
  styleUrl: './recording-tabs-single-peace.component.scss',
  standalone: true
})
export class RecordingTabsSinglePeaceComponent implements OnChanges {
  @Input() accordions!: Section | null;
  @ViewChild(RecordingDialogComponent) dialog!: RecordingDialogComponent;
  @ViewChild(RecordingsCreateDialogComponent) dialogCreate!: RecordingsCreateDialogComponent;

  isRecordingAvailable = signal(false); // change the boolean and switch --Kasun
  isLoading = signal(false);
  intakeId = signal('');
  lessonId = signal('');

  toggleAccordion(index: number): void {
    if (this.accordions?.stages && this.accordions.stages && this.accordions.stages[index]) {
      this.accordions.stages[index].expanded = !this.accordions.stages[index].expanded;
      this.otherAccordionClose(index);
    }
  }

  otherAccordionClose(currentIndex: number) {
    if (this.accordions?.stages && this.accordions.stages) {
      for (let i = 0; i < this.accordions.stages.length; i++) {
        if (i !== currentIndex && this.accordions.stages[i]) {
          this.accordions.stages[i].expanded = false;
        }
      }
    }
  }

  constructor(private route:ActivatedRoute) {
    this.isLoading.set(true);
    this.route.queryParams.subscribe(data => {
      this.intakeId.set(atob(data['intakeId']));
    });
  }

  ngOnChanges(changes:SimpleChanges): void {
    if (changes["accordions"]) {
      this.isLoading.set(false);
    }
  }

  openDialog(stageId: string) {
    this.lessonId.set(stageId)
    this.dialog.showDialog();
  }

  openAddNewRecourseDialog(propertyId: any) {
    this.lessonId.set(propertyId);
    this.dialogCreate.visible = true;
  }

  onHideNewResourceDialog() {
    this.lessonId.set('')
  }

  onHideManageResourceDialog() {
    this.lessonId.set('')
  }
}
