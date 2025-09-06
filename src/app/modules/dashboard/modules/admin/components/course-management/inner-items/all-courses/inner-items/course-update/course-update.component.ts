import {Component, EventEmitter, Input, OnChanges, OnInit, Output, signal, SimpleChanges} from '@angular/core';
import {ButtonDirective} from 'primeng/button';
import {FloatLabel} from 'primeng/floatlabel';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {InputNumber} from 'primeng/inputnumber';
import {InputText} from 'primeng/inputtext';
import {InputTextarea} from 'primeng/inputtextarea';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {Select} from 'primeng/select';
import {Textarea} from 'primeng/textarea';
import {MessageService} from 'primeng/api';
import {CourseService} from '../../../../../../../../../../services/course-service/course.service';
import {ProgressSpinner} from 'primeng/progressspinner';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {FileService} from '../../../../../../../../../../services/file-service/file.service';
interface Levels {
  name: string,
}

interface Pre{
  id:string,
  name:string
}
@Component({
  selector: 'app-course-update',
  imports: [
    // ButtonDirective,
    FloatLabel,
    FormsModule,
    InputNumber,
    InputText,
    // InputTextarea,
    // NgForOf,
    NgIf,
    ReactiveFormsModule,
    Select,
    Textarea,
    NgClass,
    // ProgressSpinner,
    NgStyle,
    PrograssSpinnerComponent,
    AutoComplete
  ],
  templateUrl: './course-update.component.html',
  standalone: true,
  styleUrl: './course-update.component.scss'
})
export class CourseUpdateComponent implements OnInit,OnChanges  {
  levels: Levels[] | undefined;
  form: FormGroup;
  items: Pre[] = []
  @Input() courseId!:string;
  @Output() isClosed = new EventEmitter()

  formChanged = signal(false);
  originalFormValues: any = null;
  isLoading = signal(false)

  courseData!:any[];

  formDetails  = new FormGroup({
    name:new FormControl('',[Validators.required]),
    des:new FormControl('',[Validators.required]),
    duration:new FormControl('',[Validators.required]),
    assigmentCount:new FormControl('',[Validators.required]),
    prerequisity:new FormControl<Pre | null>(null,[]),
    URL:new FormControl('',[Validators.required]),
    level:new FormControl<Levels | null>(null,[Validators.required]),
    image:new FormControl('',[Validators.required]),
  })

  resourceTexts = signal<string[]>(['']);

  selectedLevel: Levels | undefined;
  @Output() submitNewRole = new EventEmitter<void>();
  value3: any;
  value1: any;
  value2: any;
  image: string | ArrayBuffer | null = null;
  imageFile: File | null = null;

  constructor(private fb: FormBuilder,
              private _courseService:CourseService,
              private fileService:FileService,
              private messageService: MessageService) {
    this.form = this.fb.group({
      resources: this.fb.array([''])
    });
  }

  ngOnChanges() {
    this.isLoading.set(false)
    this.image = null
    this.formChanged.set(false)
    this.originalFormValues = null
    if (this.courseId && this.levels) {
      this.loadData()
    }
  }

  search(event: AutoCompleteCompleteEvent) {
    this.items = []
    this._courseService.getAll(event.query).subscribe({
      next:res=>{
        // console.log(res.data)
        res.data.forEach((item:any)=>{
          this.items = [...this.items,{id:item?.propertyId,name:item?.name}]
        })
      },
      error:err=>{
        console.log(err)
      }
    })
  }
  convertImageUrl(s3ImageUrl: string) {
    this.fileService.urlToFile(s3ImageUrl, 'image.jpg', 'image/jpeg')
      .then(file => {
        if (file) {
          this.imageFile = file;
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'File Conversion Failed',
            detail: 'Could not convert image URL to a file.'
          });
        }
      })
      .catch(error => {
        console.error('Error converting URL to file:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Image Error',
          detail: 'Failed to convert course thumbnail from URL.'
        });
      });
  }

  async loadData() {
    await this._courseService.getById(this.courseId).subscribe({
      next: res => {
        this.courseData = res.data
        this.setDataToFields(res.data)

        this.originalFormValues = this.formDetails.value;

        this.formDetails.valueChanges.subscribe(currentValues => {
          this.formChanged.set(this.hasFormChanged(currentValues, this.originalFormValues));
        });
      },
      error: err => {
        console.log(err)
      }
    })
  }

  hasFormChanged(currentValues: any, originalValues: any): boolean {
    if (!originalValues) return false;

    if (currentValues.name !== originalValues.name) return true;
    if (currentValues.des !== originalValues.des) return true;
    if (currentValues.duration !== originalValues.duration) return true;
    if (currentValues.price !== originalValues.price) return true;
    if (currentValues.URL !== originalValues.URL) return true;
    if (currentValues.assigmentCount !== originalValues.assigmentCount) return true;
    if (currentValues.prerequisity !== originalValues.prerequisity) return true;

    if (currentValues.level?.name !== originalValues.level?.name) return true;

    return false;
  }

  setDataToFields(data: any) {
    // console.log(data)
    this.formDetails.get('name')?.setValue(data.name);
    this.formDetails.get('des')?.setValue(data.description);
    this.formDetails.get('duration')?.setValue(data.duration);
    this.formDetails.get('URL')?.setValue(data.introVideoUrl);
    this.formDetails.get('assigmentCount')?.setValue(data.assignmentCount);

    // Fix: Change 'prerequisite' to 'prerequisity' to match the form control name
    this.formDetails.get('prerequisity')?.setValue({
      id:data?.prerequisite?.propertyId,
      name:data?.prerequisite?.name,
    });

    if (this.levels && data.courseLevel) {
      const levelObj = this.levels.find(level => level.name === data.courseLevel);
      if (levelObj) {
        this.formDetails.patchValue({
          level: levelObj
        });
        this.selectedLevel = levelObj;
      }
    }

    // this.formDetails.get('image')?.setValue(data.courseThumbnail);

    // Also set the image preview if there's a thumbnail
    if (data.courseThumbnail) {
      this.image = data.courseThumbnail;
      // this.convertImageUrl(data.courseThumbnail)
    }
  }

  ngOnInit() {
    this.levels = [
      { name: 'VERY_BEGINNER'},
      { name: 'BEGINNER'},
      { name: 'INTERMEDIATE'},
      { name: 'BUSINESS'},
      { name: 'ADVANCE_NATIVE'}
    ];
  }

  get resources() {
    return this.form.get('resources') as FormArray;
  }

  addResource() {
    if (this.canAddResource()) {
      this.resources.push(this.fb.control(''));
    }
  }

  canAddResource(): boolean {
    const lastIndex = this.resources.length - 1;
    if (lastIndex < 0) return true;

    const lastValue = this.resources.at(lastIndex).value;
    return lastValue.trim() !== '';
  }

  getFormattedIndex(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }

  submitData(){
    this.submitNewRole.emit();
  }

  onImageSelected(event: any): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.imageFile = input.files[0];
      if (this.imageFile.type.startsWith('image/')) {
        this.formChanged.set(true)
        const reader = new FileReader();
        reader.onload = (e) => {
          this.image = (e.target as FileReader).result;
        };
        reader.readAsDataURL(this.imageFile);
      } else {
        console.error('The selected file is not an image.');
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'The selected file is not an image.'
        });
      }
    }
  }

  resetForm() {
    this.form.reset();

    this.resources.clear();

    this.resources.push(this.fb.control(''));
  }


  OnHideMethod() {
    this.image = null
    this.selectedLevel = undefined;
  }

  formSubmit() {
    this.isLoading.set(true)
    const formData = new FormData();

      formData.append("name", this.formDetails.get('name')?.value || '');
      formData.append("description", this.formDetails.get('des')?.value || '');
      formData.append("duration", this.formDetails.get('duration')?.value || '');
      formData.append("assigmentCount",this.formDetails.get('assigmentCount')?.value || '')
      formData.append("introVideoUrl", this.formDetails.get('URL')?.value || '');
      formData.append("courseLevel", this.selectedLevel?.name || '');
      formData.append("prerequisite", this.formDetails.get('prerequisity')?.value?.id || '');

    if (this.imageFile) {
      formData.append("courseThumbnail", this.imageFile);
    } else {
      // formData.append("courseThumbnail", '');
    }

    // console.log(this.formDetails.get('prerequisity')?.value?.id)

    this._courseService.updateCourse(formData,this.courseId).subscribe({
      next: (res) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Course Updated',
          detail: 'Your course was successfully updated!'
        });
        this.isLoading.set(false)
        this.resetForm();
        this.OnHideMethod();
        this.isClosed.emit(true);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false)
        this.messageService.add({
          severity: 'error',
          summary: 'Submission Error',
          detail: 'Something went wrong.'
        });
      }
    });
  }
}
