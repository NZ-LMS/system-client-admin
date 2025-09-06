import {
  Component,
  effect,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  signal,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {NgClass, NgIf, NgStyle} from '@angular/common';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {Paginator, PaginatorState} from 'primeng/paginator';
import {Tooltip} from 'primeng/tooltip';
import {ButtonDirective} from 'primeng/button';
import {PrimeTemplate} from 'primeng/api';
import {TableModule} from 'primeng/table';
import {
  CourseStageService
} from '../../../../../../../../../../../../services/course-stage-service/course-stage.service';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Textarea} from 'primeng/textarea';
import {Select} from 'primeng/select';
import {DeleteLessonComponent} from './inner-items/delete-lesson/delete-lesson.component';
import {Dialog} from 'primeng/dialog';
import {UpdateStageComponent} from '../update-stage/update-stage.component';
import {UpdateLessonsComponent} from './inner-items/update-lessons/update-lessons.component';
import {
  CourseStageLessonsService
} from '../../../../../../../../../../../../services/course-stage-lessons-service/course-stage-lessons.service';
import {ToggleSwitch, ToggleSwitchChangeEvent} from 'primeng/toggleswitch';

interface Levels {
  name: string;
  code: string;
}

interface Lesson {
  lessonId: string,
  title: string,
  description: string,
  activeStatus: string
  orderIndex: string
  lessonStatus: string
}

@Component({
  selector: 'app-all-lessons',
  imports: [
    NgIf,
    NgxSkeletonLoaderComponent,
    Paginator,
    Tooltip,
    ButtonDirective,
    PrimeTemplate,
    TableModule,
    PrograssSpinnerComponent,
    NgClass,
    NgStyle,
    ReactiveFormsModule,
    Textarea,
    // Select,
    FormsModule,
    DeleteLessonComponent,
    Dialog,
    // UpdateStageComponent,
    UpdateLessonsComponent,
    ToggleSwitch
  ],
  templateUrl: './all-lessons.component.html',
  standalone: true,
  styleUrl: './all-lessons.component.scss'
})
export class AllLessonsComponent implements OnChanges {
  @Input() tableData!: any;
  isLoading = signal(false)
  page = signal(0);
  rows = signal(3);
  first = signal(0);
  totalRecords = signal(0);
  lessonData = signal<Lesson[]>([])
  lessonDummyData = signal<Lesson[]>([])
  selectedLevel!: Levels | null;
  levels = signal<Levels[]>([])
  form: FormGroup;
  selectedDataToPass = signal({})
  isRefreshData = signal(false)
  selectedLessonData = signal({})

  @ViewChild(DeleteLessonComponent) dialog!: DeleteLessonComponent;
  @ViewChild(UpdateLessonsComponent) dialogUpdate!: UpdateLessonsComponent;
  visibleUpdateLesson: boolean = false

  constructor(
    private _courseStagesService: CourseStageService,
    private _stageLessonsService: CourseStageLessonsService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      // level: [null, Validators.required]
    });
    effect(() => {

      const value = this.isRefreshData();
      if (value) {
        this.resetPagination();
        this.loadStatus().then(() => {
          this.loadData();
        })
      }
      this.isRefreshData.set(false)
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    // this.isLoading.set(true)
    // this.first.set(0)
    // this.selectedLevel = null
    // this.levels.set([])
    // this.totalRecords.set(0)
    // this.lessonData.set([])
    if (changes['tableData'] && this.tableData) {
      this.loadStatus().then(() => {
        this.loadData();
      })
    }
  }

  async loadStatus() {
    // this.resetPagination();
    // this.lessonData.set([])
    // this.totalRecords.set(0)
    // this.levels.set([])
    // this.selectedLevel = {
    //   name: '',
    //   code: ''
    // };
    // console.log('Im Updated')
    // this.levels.set([
    //   {
    //     name: 'Up-Coming',
    //     code: '1'
    //   },
    //   {
    //     name: 'On-Going',
    //     code: '2'
    //   },
    //   {
    //     name: 'Completed',
    //     code: '3'
    //   }
    // ])
    // if (this.levels()) {
    //   const levelObj = this.levels().find(level => level.name === 'Up-Coming');
    //   if (levelObj) {
    //     this.selectedLevel = levelObj;
    //     this.form.patchValue({
    //       level: levelObj
    //     });
    //   }
    // }
  }

  resetPagination() {
    this.page.set(0);
    this.first.set(0);
  }

  onPageChange(event: PaginatorState) {
    this.lessonData.set([])

    this.first.set(event.first ?? 0);
    this.rows.set(event.rows ?? 3);
    this.page.set(Math.floor((event.first ?? 0) / (event.rows ?? 3)));
    this.loadData();
  }

  loadData() {
    this.lessonData.set([])
    this._stageLessonsService.getAll(this.tableData?.stageData?.propertyId,this.page(),this.rows()).subscribe({
      next: res => {
        // console.log(res)
        if (res && res.data.dataList){
          res.data.dataList.forEach((item: any) => {
            this.lessonData.set([...this.lessonData(), {
              lessonId: item.propertyId,
              title: item.title,
              description: item.description,
              activeStatus: item.activeStatus,
              orderIndex: item.orderIndex,
              lessonStatus: item.status
            }])
          })
          this.totalRecords.set(res.data.count)
        }else {
          this.lessonData.set([])
          this.totalRecords.set(0)
        }
        this.isLoading.set(false)
      },
      error: err => {
        console.log(err)
        this.isLoading.set(false)
        this.lessonData.set([])
        this.totalRecords.set(0)
      }
    })
  }

  editLesson(stage: any) {
    this.selectedLessonData.set({lesson: stage, stageData: this.tableData.stageData.propertyId})
    this.visibleUpdateLesson = true
  }

  deleteLesson(stage: any) {
    this.selectedDataToPass.set(stage)
    this.dialog.visible = true
  }

  addLessonSubmit() {
    this.isLoading.set(true)
    const formData = new FormData()
    formData.append('title', this.form.get('title')?.value)
    formData.append('description', this.form.get('description')?.value)
    formData.append('courseStageId', this.tableData.stageData.propertyId)
    this._stageLessonsService.createLesson(formData).subscribe({
      next: res => {
        console.log(res)
        this.loadStatus().then(() => this.loadData())
        this.form.reset()
        this.form.clearValidators()
        this.isLoading.set(false)
      },
      error: err => {
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }

  isRefreshDeleteMethod(event: any) {
    if (event) {
      this.isRefreshData.set(event)
    }
  }

  updateLessonOnHide() {
    this.dialogUpdate.onHide()
  }

  isRefreshFromUpdate(event: any) {
    if (event) {
      this.isRefreshData.set(event)
      this.visibleUpdateLesson = false
    }
  }

  activeStatusOnChange(event: any) {
    this._stageLessonsService.changeActiveStatus(event.lessonId).subscribe({
      next: res => {
        console.log(res)
      },
      error: err => {
        console.log(err)
      }
    })
  }
}
