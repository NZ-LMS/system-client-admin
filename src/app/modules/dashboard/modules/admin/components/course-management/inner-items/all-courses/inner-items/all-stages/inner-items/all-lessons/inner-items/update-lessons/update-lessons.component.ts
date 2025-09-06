import {Component, EventEmitter, Input, OnChanges, Output, signal, SimpleChanges} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Select} from 'primeng/select';
import {Textarea} from 'primeng/textarea';
import {NgClass, NgIf, NgStyle} from '@angular/common';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {
  CourseStageLessonsService
} from '../../../../../../../../../../../../../../services/course-stage-lessons-service/course-stage-lessons.service';

interface Levels {
  name: string | null;
}

enum Types{
  COMPLETED,
  IN_PROGRESS,
  PENDING,
}

@Component({
  selector: 'app-update-lessons',
  imports: [
    ReactiveFormsModule,
    Select,
    Textarea,
    NgClass,
    NgStyle,
    PrograssSpinnerComponent,
    NgIf
  ],
  templateUrl: './update-lessons.component.html',
  standalone: true,
  styleUrl: './update-lessons.component.scss'
})
export class UpdateLessonsComponent implements OnChanges {
  form: FormGroup;
  selectedLevel!: Levels;
  levels = signal<Levels[]>([])
  isLoading = signal(false)
  @Input() lessonUpdateData!: any
  @Output() isRefreshFromUpdate = new EventEmitter()
  formChanged = signal(false);
  originalFormValues: any = null;

  constructor(private fb: FormBuilder,
              private stageLessonsService: CourseStageLessonsService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      level: [null, Validators.required]
    });
  }

  async ngOnChanges(changes: SimpleChanges) {
    this.isLoading.set(true)
    this.levels.set([])
    this.selectedLevel = {
      name: null
    }
    // console.log(this.lessonUpdateData)
    if (this.lessonUpdateData.lesson && changes['lessonUpdateData']) {
      await this.loadStatus().then(async () => {
        await this.loadOtherData();
      })
    }
  }

  async loadStatus() {
    // console.log('Im Updated')
    return new Promise<void>((resolve, reject)=>{
      this.stageLessonsService.allStatus().subscribe({
        next:res=>{
          console.log(res)
          res.data.forEach((item:any)=>{
            this.levels.set([...this.levels(),{
              name:item.status
            }])
            // console.log('item',item)
          })
          resolve()
        },
        error:err=>{
          console.log(err)
          reject()
        }
      })
    })

  }

  loadOtherData() {
    // console.log(this.levels())
    this.form.get('title')?.setValue(this.lessonUpdateData.lesson.title)
    this.form.get('description')?.setValue(this.lessonUpdateData.lesson.description)
    if (this.levels()) {
      const levelObj = this.levels().find(level => level.name === this.lessonUpdateData.lesson.lessonStatus);
      if (levelObj) {
        // console.log('levelOBJ',levelObj)
        this.selectedLevel = levelObj;
        this.form.patchValue({
          level: levelObj
        });
      }

      this.isLoading.set(false)
    }
    this.originalFormValues = this.form.value;
    this.form.valueChanges.subscribe(currentValues => {
      this.formChanged.set(this.hasFormChanged(currentValues, this.originalFormValues));
    });
  }

  updateLessonSubmit() {
    this.isLoading.set(true)
    const formData = new FormData()
    formData.append('title', this.form.get('title')?.value)
    formData.append('description', this.form.get('description')?.value)
    formData.append('courseStageId', this.lessonUpdateData.stageData)
    formData.append('status', this.selectedLevel.name || '')

    this.stageLessonsService.updateLesson(formData, this.lessonUpdateData.lesson.lessonId).subscribe({
      next:res=>{
        console.log(res)
        this.isRefreshFromUpdate.emit(true)
        this.form.reset()
        this.form.clearValidators()
        this.isLoading.set(false)
      },
      error:err=>{
        this.isLoading.set(false)
        console.log(err)
      }
    })
  }

  hasFormChanged(currentValues: any, originalValues: any): boolean {
    if (!originalValues) return false;

    if (currentValues.title !== originalValues.title) return true;
    if (currentValues.description !== originalValues.description) return true;
    if (currentValues.level !== originalValues.level) return true;

    return false;
  }

  onHide(){
    this.formChanged.set(false)
    this.originalFormValues = null
  }

}
