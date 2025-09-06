import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, signal} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {PrimeNG} from 'primeng/config';
import {MessageService} from 'primeng/api';
import {Toast} from 'primeng/toast';
import {FileUpload, UploadEvent} from 'primeng/fileupload';
import {Button, ButtonDirective} from 'primeng/button';
import {ProgressBar} from 'primeng/progressbar';
import {NgForOf, NgIf} from '@angular/common';
import {Badge} from 'primeng/badge';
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
import {InputTextarea} from 'primeng/inputtextarea';
import {RecordingService} from '../../../../../../../../../../services/records/recording.service';
import {HttpEvent} from '@angular/common/http';
import {DropdownModule} from 'primeng/dropdown';
import {CalendarModule} from 'primeng/calendar';
import {InputTextModule} from 'primeng/inputtext';
import {InputSwitchModule} from 'primeng/inputswitch';
import {ButtonModule} from 'primeng/button';
import {FloatLabelModule} from 'primeng/floatlabel';

@Component({
  selector: 'app-recordings-create-dialog',
  imports: [
    DropdownModule,
    CalendarModule,
    CalendarModule,
    InputSwitchModule,
    InputTextModule,
    ButtonModule,
    FloatLabelModule,
    NgIf,
    FormsModule,
    ButtonDirective,
    ReactiveFormsModule,
    InputTextarea,
    Dialog,
  ],
  templateUrl: './recordings-create-dialog.component.html',
  standalone: true,
  styleUrl: './recordings-create-dialog.component.scss'
})
export class RecordingsCreateDialogComponent implements OnInit {
  visible: boolean = false;
  @Input() intakeId: any;
  @Input() lessonId: any;  // Ensure this is correctly exposed as an Input
  @Output() onHide = new EventEmitter<boolean>();
  resourceTexts = signal<string[]>(['']);

  showDialog() {
    this.visible = true;
  }

  hideDialog(): void {
    this.visible = false;
    this.resourceTexts.set(['']);
  }

  freeAvailability: any = false;

  constructor(private recordsService: RecordingService) {
  }

  ngOnInit(): void {
    // Initialize component
  }

  loading = false;

  thumbnailImage: string | ArrayBuffer | null = null;
  thumbnail: any;

  recordData: string | ArrayBuffer | null = null;
  record: any;

  page: any = 0;
  size: any = 10;
  searchText: any = '';
  dataArray: any[] = [];
  count = 0;
  filter: any = null;

  form = new FormGroup({
    header: new FormControl('',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(750)]),
    topic: new FormControl('',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(750)]),
    extraNote: new FormControl('',
      [
        Validators.minLength(3),
        Validators.maxLength(750)]),
    record: new FormControl('',
      [Validators.required]),
    lectureDate: new FormControl('',
      [Validators.required]),
    length: new FormControl('',
      [Validators.required]),
    thumbnail: new FormControl('',
      [Validators.required])
  });

  onThumbnailSelected(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    this.thumbnail = fileInput.files?.[0];
    if (this.thumbnail) {
      if (this.isThumbnailSizeValid(this.thumbnail)) {
        const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
        const fileExtension = this.thumbnail.name.split('.').pop()?.toLowerCase();

        if (fileExtension && allowedExtensions.includes(fileExtension)) {
          this.handleThumbnailFile(this.thumbnail);
        } else {
          this.thumbnail = null;
          fileInput.value = '';
          alert("Please select a valid file with jpg, jpeg, or png extension.");
          return;
        }

      } else {
        this.thumbnail = null;
        fileInput.value = '';
        alert('Selected file size exceeds 5 MB.');
        return;
      }
    }
  }

  isThumbnailSizeValid(file: File): boolean {
    const maxSizeInBytes = 5 * 1024 * 1024; // 5 MB in bytes
    return file.size <= maxSizeInBytes;
  }

  handleThumbnailFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      this.thumbnailImage = reader.result;
    };
    reader.readAsDataURL(file);
  }

  onRecordSelected(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    this.record = fileInput.files?.[0];
    if (this.record) {
      if (this.isRecordSizeValid(this.record)) {
        const allowedExtensions = ['mp4', 'avi', 'mov'];
        const fileExtension = this.record.name.split('.').pop()?.toLowerCase();

        if (fileExtension && allowedExtensions.includes(fileExtension)) {
          this.handleRecordFile(this.record);
        } else {
          this.record = null;
          fileInput.value = '';
          alert("Please select a valid file with 'mp4', 'avi', 'mov' extension.");
          return;
        }

      } else {
        this.record = null;
        fileInput.value = '';
        alert('Selected file size exceeds 5 GB.');
        return;
      }
    }
  }

  isRecordSizeValid(file: File): boolean {
    const maxSizeInBytes = 5 * 1024 * 1024 * 1024; // 5 GB in bytes
    return file.size <= maxSizeInBytes;
  }

  handleRecordFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      this.recordData = reader.result;
    };
    reader.readAsDataURL(file);
  }

  create() {
    this.loading = true;
    const formData = new FormData();

    const currentDate = new Date();
    let dueDate = new Date(this.form?.value?.lectureDate!);

    const data = {
      date: dueDate.toISOString(),
      freeAvailability: false,
      title: this.form.value.header!,
      length: this.form.value.length!,
      intakeId: this.intakeId,
      courseStageContentId: this.lessonId,
    };

    console.log( ' data', data );

    formData.append('thumbnail', this.thumbnail);
    formData.append('video', this.record);
    const blobOverrides = JSON.stringify(data);
    formData.append('data', blobOverrides);

    this.recordsService.create(formData)
      .subscribe((event: HttpEvent<any>) => {
        this.loading = false;
        this.hideDialog();
      }, error => {
        this.loading = false;
        alert(`Upload failed: ${error?.error?.message}`);
      });
  }

  public closeDialog() {
    this.visible = false;
    this.OnHideMethod();
  }

  OnHideMethod() {
    this.onHide.emit(true);
    this.form.reset()
    this.form.clearValidators()
  }
}
