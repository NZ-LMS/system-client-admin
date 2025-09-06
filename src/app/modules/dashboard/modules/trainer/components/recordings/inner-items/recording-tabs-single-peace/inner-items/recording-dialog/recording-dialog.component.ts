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
import {Dialog} from 'primeng/dialog';
import {TableModule} from 'primeng/table';
import {InputText} from 'primeng/inputtext';
import {DatePipe, NgIf} from '@angular/common';
import {Tooltip} from 'primeng/tooltip';
import {
  RecordingsDeleteConfirmationDialogComponent
} from '../recordings-delete-confirmation-dialog/recordings-delete-confirmation-dialog.component';
import {RecordingsUpdateDialogComponent} from '../recordings-update-dialog/recordings-update-dialog.component';
import {ButtonDirective} from 'primeng/button';
import {RecordingService} from '../../../../../../../../../../services/records/recording.service';
import {MessageService} from 'primeng/api';

interface Lesson {
  lessons: string,
  duration: string,
  lecture: string,
  status: string
}

interface Recording {
  title: string,
  duration: string,
  date: string,
  formattedDate?: string
}

@Component({
  selector: 'app-recording-dialog',
  imports: [
    Dialog,
    TableModule,
    RecordingsDeleteConfirmationDialogComponent,
    RecordingsUpdateDialogComponent,
    ButtonDirective,
    NgIf
  ],
  templateUrl: './recording-dialog.component.html',
  styleUrl: './recording-dialog.component.scss',
  standalone: true,
  providers: [DatePipe]
})
export class RecordingDialogComponent implements OnChanges {
  visible: boolean = false;
  @Input() intake: any
  @Input() lessonId: any
  @Output() onHide = new EventEmitter();
isLoading = signal(false)
  @ViewChild(RecordingsDeleteConfirmationDialogComponent) dialogDelete!: RecordingsDeleteConfirmationDialogComponent;
  @ViewChild(RecordingsUpdateDialogComponent) dialogUpdate!: RecordingsUpdateDialogComponent;
recordingId = signal('')
  recordings: Recording[] = [];

  constructor(
    private lectureRecordingsService: RecordingService,
    private datePipe: DatePipe,
    private messageService:MessageService
  ) {
    this.isLoading.set(true)
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['lessonId']) {
      this.loadData()
    }
  }

  loadData() {
    this.lectureRecordingsService.loadAll(this.intake, this.lessonId).subscribe({
      next: res => {

        this.recordings = res.data.map((recording: Recording) => {

          return {
            ...recording,
            formattedDate: this.datePipe.transform(recording.date, 'd MMMM yyyy')
          };
        });
        this.isLoading.set(false)
      },
      error: err => {
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }


  formatDate(date: string): string {
    return this.datePipe.transform(date, 'd MMMM yyyy') || '';
  }

  showDialog() {
    this.visible = true;
  }

  hideDialog() {
    this.visible = false;
  }

  showDeleteDialog(propertyId: any) {
    this.recordingId.set(propertyId)
    this.dialogDelete.showDialog()
  }

  deleteRecording(status: any) {
    if (status){
      this.isLoading.set(true)
      this.lectureRecordingsService.deleteRecording(this.recordingId()).subscribe({
        next:res=>{
          this.loadData()
          this.isLoading.set(false)
          this.recordingId.set('')
        },
        error:err=>{
          console.log(err)
        }
      })
    }else {
      this.recordingId.set('')
    }
  }

  showUpdateDialog() {
    this.dialogUpdate.showDialog()
  }

  OnHideMethod() {
    this.onHide.emit(true)
  }

  toggleDownload(recording: any): void {
    // Show spinner
    recording.isToggling = true;

    this.lectureRecordingsService.changeDownloadOption(recording.propertyId).subscribe({
      next:(res)=>{
        setTimeout(() => {
          // Toggle the download status
          recording.downloadEnabled = !recording.downloadEnabled;

          // Hide spinner
          recording.isToggling = false;
        }, 1000); // Simulated delay

      },
      error:(err)=>{
        console.error(err);
        this.messageService.add({severity: 'warn', summary: 'Warn', detail: 'Trouble in changing download status!'});
        recording.isToggling = false;
      },
      complete:()=>{}
    })

  }


}
