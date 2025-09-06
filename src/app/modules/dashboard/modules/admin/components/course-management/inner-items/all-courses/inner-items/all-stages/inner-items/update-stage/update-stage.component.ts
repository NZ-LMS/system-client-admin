import {Component, EventEmitter, Input, OnChanges, OnInit, Output, signal, SimpleChanges} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {FloatLabel} from 'primeng/floatlabel';
import {Textarea} from 'primeng/textarea';
import {Select} from 'primeng/select';
import {NgClass, NgIf, NgStyle} from '@angular/common';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {
  CourseStageService
} from '../../../../../../../../../../../../services/course-stage-service/course-stage.service';

interface Levels {
  name: string;
  code: string;
}

@Component({
  selector: 'app-update-stage',
  imports: [
    ReactiveFormsModule,
    // FloatLabel,
    Textarea,
    Select,
    NgClass,
    NgStyle,
    PrograssSpinnerComponent,
    NgIf
  ],
  templateUrl: './update-stage.component.html',
  standalone: true,
  styleUrl: './update-stage.component.scss'
})
export class UpdateStageComponent implements OnInit, OnChanges {
  selectedLevel: Levels | null = null;
  levels = signal<Levels[]>([])
  form: FormGroup;
  @Input() stageData!: any
  isLoading = signal(false)
  formChanged = signal(false);
  @Output() isClosed = new EventEmitter()
  originalFormValues: any = null;

  constructor(private fb: FormBuilder, private _courseStagesService: CourseStageService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      des: ['', Validators.required],
      level: [null, Validators.required]
    });

  }

  ngOnInit(): void {

  }

  ngOnChanges() {
    this.isLoading.set(true)
    this.selectedLevel = null
    this.levels.set([])
    if (this.stageData) {
      this.loadCourseTypes().then(() => {
        this.loadData();
      })
    }
  }

  loadCourseTypes() {
    return new Promise<void>((resolve, reject) => {
      this._courseStagesService.getAllTypes().subscribe({
        next: res => {
          const types = res.data.map((item: any) => ({
            name: item.courseContentType,
            code: item.propertyId
          }));
          this.levels.set(types);
          resolve();
        },
        error: err => {
          console.log(err);
          reject(err);
        }
      });
    });
  }

  loadData() {
    this.form.get('title')?.setValue(this.stageData?.stage?.title)
    this.form.get('des')?.setValue(this.stageData?.stage?.description)
    // this.selectedLevel = this.stageData.
    if (this.levels() && this.stageData?.courseType?.courseContentType) {
      const levelObj = this.levels().find(level => level?.name === this.stageData?.courseType?.courseContentType.toUpperCase());
      if (levelObj) {
        this.selectedLevel = levelObj;
        this.form.patchValue({
          level: levelObj
        });
      }
    }
    this.originalFormValues = this.form.value;

    this.form.valueChanges.subscribe(currentValues => {
      this.formChanged.set(this.hasFormChanged(currentValues, this.originalFormValues));
    });
    this.isLoading.set(false)
  }

  hasFormChanged(currentValues: any, originalValues: any): boolean {
    if (!originalValues) return false;

    if (currentValues.title !== originalValues.title) return true;
    if (currentValues.des !== originalValues.des) return true;
    if (currentValues.level !== originalValues.level) return true;

    return false;
  }

  onHide() {
    this.form.reset()
    this.form.clearValidators()
    this.selectedLevel = null
    this.levels.set([])
    this.formChanged.set(false)
    this.originalFormValues = null
  }

  editStageSubmit() {
    this.isLoading.set(true)
    const form = new FormData();
    form.append('title',this.form.get('title')?.value)
    form.append('description',this.form.get('des')?.value)
    form.append('courseId',this.stageData.courseId)
    form.append('courseContentType',this.selectedLevel?.code || '')
    this._courseStagesService.updateStage(form,this.stageData.stage.propertyId).subscribe({
      next:res=>{
        this.isLoading.set(false)
        this.isClosed.emit(true)
        this.onHide()
      },
      error:err=>{
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }
}
