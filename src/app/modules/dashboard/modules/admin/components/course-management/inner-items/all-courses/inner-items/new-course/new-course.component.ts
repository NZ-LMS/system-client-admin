import {Component, EventEmitter, OnInit, Output, signal, ViewChild} from '@angular/core';
import {FloatLabel} from 'primeng/floatlabel';
import {Textarea} from 'primeng/textarea';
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
import {Select} from 'primeng/select';
import {ButtonDirective} from 'primeng/button';
import {InputTextarea} from 'primeng/inputtextarea';
import {NgClass, NgForOf, NgIf, NgStyle} from '@angular/common';
import {MessageService} from 'primeng/api';
import {it} from 'node:test';
import {CourseService} from '../../../../../../../../../../services/course-service/course.service';
import {ProgressSpinner} from 'primeng/progressspinner';
import {AllCourcesComponent} from '../../all-cources.component';
import {CourseToolBarComponent} from '../course-tool-bar/course-tool-bar.component';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';

interface Levels {
  name: string;
  code: string;
}

@Component({
  selector: 'app-new-course',
  imports: [
    // FloatLabel,
    Textarea,
    FormsModule,
    InputNumber,
    InputText,
    Select,
    // ButtonDirective,
    ReactiveFormsModule,
    // InputTextarea,
    // NgForOf,
    NgIf,
    NgClass,
    // ProgressSpinner,
    NgStyle,
    PrograssSpinnerComponent,
    AutoComplete
  ],
  templateUrl: './new-course.component.html',
  standalone: true,
  styleUrl: './new-course.component.scss'
})
export class NewCourseComponent implements OnInit {
  levels: Levels[] | undefined;
  form: FormGroup;
  items: any[] = []
  isLoading = signal(false);
  @Output() isClosed = new EventEmitter();

  formDetails  = new FormGroup({
    name:new FormControl('',[Validators.required]),
    des:new FormControl('',[Validators.required]),
    duration:new FormControl('',[Validators.required]),
    assigmentCount:new FormControl('',[Validators.required]),
    prerequisity:new FormControl('',[]),
    URL:new FormControl('',[Validators.required]),
    level:new FormControl('',[Validators.required]),
    image:new FormControl('',[Validators.required]),
  })

  resourceTexts = signal<string[]>(['']);

  selectedLevel: Levels | undefined;
  @Output() submitNewRole = new EventEmitter<void>();
  value1: any;
  value2: any;
  image: string | ArrayBuffer | null = null;
  imageFile: File | null = null;
  selectedImage:any;
  value3: any;

  constructor(private fb: FormBuilder,
              private _courseService:CourseService,
              private messageService: MessageService) {
    this.form = this.fb.group({
      resources: this.fb.array([''])
    });
    this.isLoading.set(true)
  }

  ngOnInit() {
    this.levels = [
      { name: 'VERY_BEGINNER', code: '1' },
      { name: 'BEGINNER', code: '2' },
      { name: 'INTERMEDIATE', code: '3' },
      { name: 'BUSINESS', code: '4' },
      { name: 'ADVANCE_NATIVE', code: '5' }
    ];
    this.isLoading.set(false)
  }

  search(event: AutoCompleteCompleteEvent) {
    this.items = []
    this._courseService.getAll(event.query).subscribe({
      next:res=>{
        console.log(res.data)
        res.data.forEach((item:any)=>{
          this.items = [...this.items,{name:item.name,id:item.propertyId}]
        })
      },
      error:err=>{
        console.log(err)
      }
    })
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
    this.selectedImage = event
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.imageFile = input.files[0];
      if (this.imageFile.type.startsWith('image/')) {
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
    this.formDetails.reset()
    this.formDetails.clearValidators()
  }

  formSubmit() {
    console.log(this.form.get('prerequisity')?.value)
    this.isLoading.set(true)
    const formData = new FormData();

    if(this.formDetails.get('prerequisity')?.value){
      formData.append("name", this.formDetails.get('name')?.value || '');
      formData.append("description", this.formDetails.get('des')?.value || '');
      formData.append("duration", this.formDetails.get('duration')?.value || '');
      formData.append("assigmentCount",this.formDetails.get('assigmentCount')?.value || '')
      formData.append("introVideoUrl", this.formDetails.get('URL')?.value || '');
      formData.append("courseLevel", this.selectedLevel?.name || '');
      formData.append("prerequisite", this.formDetails.get('prerequisity')?.value || '');

    }
    else{
      formData.append("name", this.formDetails.get('name')?.value || '');
      formData.append("description", this.formDetails.get('des')?.value || '');
      formData.append("duration", this.formDetails.get('duration')?.value || '');
      formData.append("assigmentCount",this.formDetails.get('assigmentCount')?.value || '')
      formData.append("introVideoUrl", this.formDetails.get('URL')?.value || '');
      formData.append("courseLevel", this.selectedLevel?.name || '');

    }

    if (this.imageFile) {
      formData.append("courseThumbnail", this.imageFile);
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'No Image',
        detail: 'Please upload an image before submitting.'
      });
      return;
    }

    this._courseService.createCourse(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.messageService.add({
          severity: 'success',
          summary: 'Course Created',
          detail: 'Your course was successfully created!'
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
          detail: err?.error?.message
        });
      }
    });
  }

}
