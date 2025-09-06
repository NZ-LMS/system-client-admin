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
import {ButtonDirective} from 'primeng/button';
import {FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {InputTextarea} from 'primeng/inputtextarea';
import {MessageService} from 'primeng/api';
import {FloatLabel} from 'primeng/floatlabel';
import {Textarea} from 'primeng/textarea';
import {Select} from 'primeng/select';
import {TableModule} from 'primeng/table';
import {Tooltip} from 'primeng/tooltip';
import {
  CourseDeleteConfirmationDialogComponent
} from '../course-delete-confirmation-dialog/course-delete-confirmation-dialog.component';
import {Dialog} from 'primeng/dialog';
import {CourseUpdateComponent} from '../course-update/course-update.component';
import {CourseViewLogComponent} from "../course-view-log/course-view-log.component";
import {UpdateStageComponent} from './inner-items/update-stage/update-stage.component';
import {AllCourcesComponent} from '../../all-cources.component';
import {CourseStageService} from '../../../../../../../../../../services/course-stage-service/course-stage.service';
import {StageTabsComponent} from './inner-items/stage-tabs/stage-tabs.component';
import {NgClass, NgIf, NgStyle} from '@angular/common';
import {ProgressSpinner} from 'primeng/progressspinner';
import {StageTabTableComponent} from './inner-items/stage-tab-table/stage-tab-table.component';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';

interface Levels {
  name: string;
  code: string;
}

interface TableStructure {
  no: string,
  title: string,
  des: string,
  courseType: string
}

@Component({
  selector: 'app-all-stages',
  imports: [
    // ButtonDirective,
    ReactiveFormsModule,
    // InputTextarea,
    // FloatLabel,
    FormsModule,
    Textarea,
    Select,
    TableModule,
    // Tooltip,
    CourseDeleteConfirmationDialogComponent,
    Dialog,
    // CourseUpdateComponent,
    // CourseViewLogComponent,
    UpdateStageComponent,
    StageTabsComponent,
    NgClass,
    NgIf,
    // ProgressSpinner,
    NgStyle,
    PrograssSpinnerComponent
  ],
  templateUrl: './all-stages.component.html',
  standalone: true,
  styleUrl: './all-stages.component.scss'
})
export class AllStagesComponent implements OnInit, OnChanges {

  @Input() courseId!: string;
  @ViewChild(CourseDeleteConfirmationDialogComponent) dialog!: CourseDeleteConfirmationDialogComponent;
  @ViewChild(StageTabsComponent) dialogTabs!: StageTabsComponent;
  @Output() isClosedAllStages = new EventEmitter()
  selectedLevel!: Levels;
  levels = signal<Levels[]>([])
  form: FormGroup;
  value3: any;
  isLoading = signal(false)

  allStages: TableStructure[] = []
  visibleUpdate: boolean = false;
  visibleUpdateStage: boolean = false;
  isClosed = signal(false)
  selectedStageData = signal({})

  constructor(
    private fb: FormBuilder,
    private _courseStage: CourseStageService
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      des: ['', Validators.required],
      level: [null, Validators.required]
    });

  }

  ngOnChanges() {
    this.isLoading.set(true)
    this.isClosed.set(false)
    this.loadAllTypes()
  }

  ngOnInit() {
    this.isLoading.set(true)
    this.allStages = [
      {
        no: '1',
        title: 'Stage 01',
        des: 'Stage 01 Des',
        courseType: 'Online'
      },
      {
        no: '2',
        title: 'Stage 02',
        des: 'Stage 02 Des',
        courseType: 'Physical'
      },
      {
        no: '3',
        title: 'Stage 03',
        des: 'Stage 03 Des',
        courseType: 'Online'
      },
    ]
  }

  loadAllTypes() {
    this._courseStage.getAllTypes().subscribe({
      next: res => {
        res.data.forEach((item: any) => {
          this.levels?.set([...this.levels(), {
            name: item.courseContentType,
            code: item.propertyId
          }])
        })
        this.isLoading.set(false)
        this.isClosed.set(true)
      },
      error: err => {
        this.isLoading.set(false)
        console.log(err)
      }
    })
  }

  editQuestion(q: TableStructure) {
    this.visibleUpdateStage = true;
  }

  deleteQuestion(q: string) {
    this.dialog.showDialog(q, "STAGE")
  }

  getFormattedIndex(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }

  OnHide() {
    this.selectedLevel = {
      name:'',
      code:''
    }
    this.form.reset()
    this.form.clearValidators()
  }

  addStageSubmit() {
    this.isLoading.set(true)
    const formObj = new FormData()
    formObj.append('title',this.form.get('title')?.value)
    formObj.append('description',this.form.get('des')?.value)
    formObj.append('courseId',this.courseId)
    formObj.append('courseContentType',this.selectedLevel?.code)
    this._courseStage.createStage(formObj).subscribe({
      next:res=>{
        this.isLoading.set(false)
        this.form.reset()
        this.form.clearValidators()
        this.dialogTabs.isRefreshTabsTable.set(true)
      },
      error:err=>{
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }

  async isDeleteOrUpdateMethod(event: any) {
    if (event.type == 'update') {
      // this.visibleUpdateStage = true
      // this.isClosedAllStages.emit(true)
    } else if (event.type == 'delete') {
      this.dialog.showDialog(event.data.propertyId, 'STAGE')
      this.isClosedAllStages.emit(true)
    } else {
      this.isClosedAllStages.emit(false)
    }
  }

  isYesMethod(event: any) {
    if (event){
      this.dialogTabs.isRefreshTabsTable.set(true)
    }
  }

  UpdateStageOnHide() {
    this.selectedStageData.set({})
  }
}
