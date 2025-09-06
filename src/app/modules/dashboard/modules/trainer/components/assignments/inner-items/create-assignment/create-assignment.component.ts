import {Component, OnInit, ViewChildren, QueryList, ElementRef, ViewChild, OnDestroy, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgIf, NgForOf, NgClass} from '@angular/common';
import {Tooltip} from 'primeng/tooltip';
import {Textarea} from 'primeng/textarea';
import {Divider} from 'primeng/divider';
import {MessageService} from 'primeng/api';
import {QuestionAnswerComponent} from './inner-items/question-answer/question-answer.component';
import {QuestionTableComponent} from './inner-items/question-table/question-table.component';
import {BreakCrumbForLmsComponent} from '../../../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {CofugurationsTableComponent} from './inner-items/cofugurations-table/cofugurations-table.component';
import { ActivatedRoute } from '@angular/router';
import {AssignmentQuestionService} from '../../../../../../../../services/assignment/assignment-question.service';
import {RequestLessonAssignmentDTO} from '../../../../../../../../dto/request-lesson-assignment-dto';
import {RequestAssignmentQuestionDTO} from '../../../../../../../../dto/request-assignment-question-dto';
import {RequestAssignmentSubQuestionDTO} from '../../../../../../../../dto/request-assignment-sub-question-dto';
import {RequestAssignmentAnswersDTO} from '../../../../../../../../dto/request-assignment-answers-dto';
import {AssignmentQuestionImageService} from '../../../../../../../../services/assignment/assignment-question-image.service';
import {AssignmentQuestionAudioService} from '../../../../../../../../services/assignment/assignment-question-audio.service';
import {PrograssSpinnerComponent} from '../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {LessonAssignmentService} from '../../../../../../../../services/assignment/lesson-assignment.service';

@Component({
  selector: 'app-create-assignment',
  standalone: true,
  imports: [
    Tooltip,
    NgIf,
    NgForOf,
    Textarea,
    Divider,
    FormsModule,
    ReactiveFormsModule,
    QuestionAnswerComponent,
    QuestionTableComponent,
    BreakCrumbForLmsComponent,
    CofugurationsTableComponent,
    PrograssSpinnerComponent
  ],
  templateUrl: './create-assignment.component.html',
  styleUrl: './create-assignment.component.scss',
})
export class CreateAssignmentComponent implements OnInit, OnDestroy {
  @ViewChildren(QuestionAnswerComponent) questionComponents!: QueryList<QuestionAnswerComponent>;
  @ViewChild(QuestionTableComponent) questionTableComponent!: QuestionTableComponent;
  @ViewChild(QuestionAnswerComponent) questionAnswerComponent!: QuestionAnswerComponent;
  @ViewChild('audioPlayer') audioPlayerRef!: ElementRef<HTMLAudioElement>;


  assignmentForm!: FormGroup;
  showQuestionParagraph: boolean = false;
  showImageInput: boolean = false;
  showVoiceInput: boolean = false;
  questionSets: number[] = [0]; // Start with one question
  allQuestions: RequestAssignmentSubQuestionDTO[] = [];

  image: string | ArrayBuffer | null = null;
  imageFile: File | null = null;

  // Voice recording related properties
  audio: string | null = null;
  audioFile: File | null = null;
  isRecording: boolean = false;
  mediaRecorder: MediaRecorder | null = null;
  audioChunks: Blob[] = [];
  audioDuration: number = 0;
  maxRecordingTime: number = 300; // 5 minutes in seconds
  recordingTimer: any = null;
  currentRecordingTime: number = 0;
  isPlaying: boolean = false;
  audioStream: MediaStream | null = null;
  micPermissionChecking: boolean = false;
  submitedQuestion = false;
  receivedQusetionCount: number = 0;
  statusType = '';


  loading = false;
  assignmentId = '';
  questionId = '';
  isInvalidQuestion = true;

  uploadingImage = false;
  uploadingAudio = false;

  lessonId = '';
  intakeId = signal('')


  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private route: ActivatedRoute,
    private assignmentQuestionService:AssignmentQuestionService,
    private assignmentQuestionImageService:AssignmentQuestionImageService,
    private assignmentQuestionAudioService:AssignmentQuestionAudioService,
    private lessonAssignmentService:LessonAssignmentService
  ) {
  }

  ngOnInit(): void {
    this.assignmentForm = this.fb.group({
      questionParagraph: [''],
    });

    const id = this.route.snapshot.paramMap.get('id')
    const intakeId = this.route.snapshot.paramMap.get('intakeId')
    const isLessonId = this.route.snapshot.paramMap.get('isLessonId') === 'true';

    if (intakeId != null) {
      this.intakeId.set(intakeId);
    }
    if(isLessonId){
      // console.log('comming lesson id', id);
      this.lessonId = id!;
    }
    else{
      // console.log('comming ass id', id);
      this.assignmentId = id!;
    }
    // console.log(this.intakeId())
  }

  receiveQuestionCount(num: number) {
    this.receivedQusetionCount = num;
  }

  emitedStatusType(type:string){
    this.statusType = type;
  }

  onAddQuestionToList(): void {
    this.allQuestions = this.questionComponents
      .map(component => component.getData())
      .filter((q): q is RequestAssignmentSubQuestionDTO => q !== null);

    // console.log('All Questions:', this.allQuestions);

    if(this.isInvalidQuestion){
     return;
    }
    else{
      this.submitQuestionsToList();
    }

    // Example: Push into your main assignment structure or send to backend
    // this.assignment.questions = allQuestions;
  }

  handleCorrectAnswerStatus(isValid: boolean) {
    // console.log('value', isValid)
    if (isValid ) {
      this.isInvalidQuestion = false
    }
    else if(this.submitedQuestion){
     return;
    }
    else{
      this.isInvalidQuestion = true
      this.messageService.add({severity: 'warn', summary: 'Warn', detail: 'Each question must have at least one correct answer!'});
      return;
    }
  }

  onSubmit(): void {
    // console.log('click')

    if (this.showImageInput && !this.imageFile) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please upload an image file'
      });
      return;
    }

    if (this.showVoiceInput && !this.audioFile) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please upload an audio file'
      });
      return;
    }

    if (this.showQuestionParagraph && !this.assignmentForm.get('questionParagraph')?.value) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please add question paragraph'
      });
      return;
    }




      this.onAddQuestionToList();

  }

  submitQuestionsToList(){
    if(this.allQuestions.length> 0 && !this.isInvalidQuestion){
      this.loading = true;

      const dto: RequestAssignmentQuestionDTO = {
        paragraph: this.assignmentForm.get('questionParagraph')?.value,
        subQuestions: this.allQuestions
      };
      this.submitedQuestion = false;
      this.assignmentQuestionService.createAssignmentQuestion(this.assignmentId,dto)
        .subscribe({
          next: response => {

            this.submitedQuestion = true;
            this.questionId = response?.data;

            if(this.audioFile && this.imageFile){
              this.uploadAudio();
            }
            else if (this.audioFile){
              this.uploadAudio();
            }
            else if (this.imageFile){
              this.uploadImage();
              }
            else{
              this.loading = false;
              this.restForm();
              this.questionTableComponent.getAllQuestions();
              this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
            }

          },
          error: error => {
            this.loading = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }
  }

  removeQuestionSet(index: number): void {
    this.questionSets.splice(index, 1);
  }

  restForm(){
    this.closeVoiceInput();
    this.removeParagraph();
    this.removeSelectedFile();
    this.removeSelectedAudio();
    this.questionAnswerComponent.resetForm();
    this.questionSets =  [0];
  }

  uploadImage(){
    if(this.imageFile && this.questionId) {
      this.uploadingImage = true;
      this.loading = true;

      this.assignmentQuestionImageService.uploadImage(this.imageFile,this.questionId)
        .subscribe({
          next: response => {
            this.loading = false;
            this.uploadingImage = false;
            this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});

            if(!this.uploadingAudio && !this.uploadingImage ){
              this.questionTableComponent.getAllQuestions();
              this.restForm();
            }
          },
          error: error => {
            this.loading = false;
            this.uploadingImage = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }
  }

  uploadAudio(){
    if(this.audioFile && this.questionId) {
      this.uploadingAudio = true;
      this.loading = true;

      this.assignmentQuestionAudioService.uploadAudio(this.audioFile,this.questionId)
        .subscribe({
          next: response => {
            this.loading = false;
            this.uploadingAudio = false;
            this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
            this.uploadImage();
            if(!this.uploadingAudio && !this.uploadingImage ){
              this.restForm();
              this.questionTableComponent.getAllQuestions();
            }
          },
          error: error => {
            this.loading = false;
            this.uploadingAudio = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }

  }

  handleAssignmentId(data: string) {
    this.assignmentId = data;
    // console.log('emited id',this.assignmentId)
  }

  ngOnDestroy(): void {
    // Clean up resources
    this.stopRecording();
    this.releaseAudioResources();

    if (this.audio) {
      URL.revokeObjectURL(this.audio);
    }
  }

  releaseAudioResources(): void {
    // Stop any active audio stream tracks
    if (this.audioStream) {
      this.audioStream.getTracks().forEach(track => {
        track.stop();
      });
      this.audioStream = null;
    }

    // Clear recording timer
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer);
      this.recordingTimer = null;
    }
  }

  toggleParagraph(): void {
    this.showQuestionParagraph = true;
  }

  removeParagraph(): void {
    this.showQuestionParagraph = false;
    this.assignmentForm.get('questionParagraph')?.reset();
  }

  toggleImageInput(): void {
    this.showImageInput = true;
  }

  toggleVoiceInput(): void {
    this.showVoiceInput = true;

    // Pre-check microphone permission to provide better user experience
    if (!this.audio && !this.isRecording) {
      this.checkMicrophonePermission();
    }
  }

  closeVoiceInput(): void {
    this.showVoiceInput = false;
    this.audio = null;
    this.audioFile = null;
    this.isRecording = false;
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.audioDuration = 0;
    this.recordingTimer = null;
    this.currentRecordingTime = 0;
    this.isPlaying = false;
    this.audioStream = null;
    // this.micPermissionChecking = false;

    // console.log('clicked');
  }

  checkMicrophonePermission(): void {
    // Skip if already checking
    if (this.micPermissionChecking) return;

    this.micPermissionChecking = true;

    // Check if the browser supports getUserMedia
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.messageService.add({
        severity: 'error',
        summary: 'Browser Incompatible',
        detail: 'Your browser does not support audio recording.'
      });
      this.micPermissionChecking = false;
      return;
    }

    // Request permission with minimal audio constraints to just check permissions
    navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    })
      .then(stream => {
        // Permission granted - clean up immediately, we'll request again when needed
        stream.getTracks().forEach(track => track.stop());

        // Use PrimeNG toast to notify user
        this.messageService.add({
          severity: 'info',
          summary: 'Microphone Ready',
          detail: 'Microphone access granted. You can now record audio.'
        });

        this.micPermissionChecking = false;
      })
      .catch(error => {
        console.error('Error accessing microphone during permission check:', error);

        let errorMessage = '';

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          errorMessage = 'Microphone access was denied. Please enable microphone access in your browser settings and refresh the page.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
          errorMessage = 'No microphone found. Please connect a microphone and try again.';
        } else {
          errorMessage = `Microphone error: ${error.message || error.name || 'Unknown error'}`;
        }

        this.messageService.add({
          severity: 'warn',
          summary: 'Microphone Access',
          detail: errorMessage,
          sticky: true
        });

        this.micPermissionChecking = false;
      });
  }

  onImageSelected(event: any): void {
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

  onAudioSelected(event: any): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.audioFile = input.files[0];

      // Check if the file is an audio file
      const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'];

      if (validTypes.includes(this.audioFile.type)) {
        // Release previous URL if exists
        if (this.audio) {
          URL.revokeObjectURL(this.audio);
        }

        // Create object URL for the audio file
        this.audio = URL.createObjectURL(this.audioFile);

        // Get audio duration when metadata is loaded
        const tempAudio = new Audio();
        tempAudio.src = this.audio;
        tempAudio.onloadedmetadata = () => {
          this.audioDuration = tempAudio.duration;
        };
      } else {
        console.error('The selected file is not a supported audio file.');
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'The selected file is not a supported audio file. Please use MP3 or WAV format.'
        });

        // Reset file input
        input.value = '';
        this.audioFile = null;
      }
    }
  }

  startRecording(): void {
    // Don't start a new recording if already recording
    if (this.isRecording) return;

    // Release any existing audio resources
    this.releaseAudioResources();

    // Reset recording data
    this.audioChunks = [];
    this.currentRecordingTime = 0;

    // Request microphone with optimized settings for voice recording
    navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    })
      .then(stream => {
        // Store stream reference for cleanup
        this.audioStream = stream;
        this.isRecording = true;

        try {
          // Create media recorder with specific MIME type
          // Try various options for better browser compatibility
          const options = {mimeType: 'audio/webm'};
          try {
            this.mediaRecorder = new MediaRecorder(stream, options);
          } catch (e) {
            console.warn('audio/webm not supported, trying alternative format');
            this.mediaRecorder = new MediaRecorder(stream);
          }

          // Collect audio chunks
          this.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
              this.audioChunks.push(event.data);
            }
          };

          // Handle recording completion
          this.mediaRecorder.onstop = () => {
            // Create appropriate audio blob (mp3 or webm)
            const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
            const audioBlob = new Blob(this.audioChunks, {type: mimeType});
            const fileExtension = mimeType.includes('webm') ? 'webm' : 'mp3';

            // Create file from blob
            this.audioFile = new File(
              [audioBlob],
              `recording.${fileExtension}`,
              {type: mimeType}
            );

            // Release previous URL if exists
            if (this.audio) {
              URL.revokeObjectURL(this.audio);
            }

            // Create a new object URL
            this.audio = URL.createObjectURL(audioBlob);

            // Get audio duration
            const tempAudio = new Audio();
            tempAudio.src = this.audio;
            tempAudio.onloadedmetadata = () => {
              this.audioDuration = tempAudio.duration;
            };

            // Success message
            this.messageService.add({
              severity: 'success',
              summary: 'Recording Complete',
              detail: `Audio recorded successfully (${this.formatTime(this.currentRecordingTime)})`
            });
          };

          // Start recording
          this.mediaRecorder.start(1000); // Collect data every second

          // Set timer for recording
          this.recordingTimer = setInterval(() => {
            this.currentRecordingTime++;
            if (this.currentRecordingTime >= this.maxRecordingTime) {
              this.stopRecording();
            }
          }, 1000);
        } catch (err) {
          // Handle MediaRecorder creation errors
          console.error('Error creating MediaRecorder:', err);
          this.releaseAudioResources();
          this.isRecording = false;

          this.messageService.add({
            severity: 'error',
            summary: 'Recording Error',
            detail: 'Failed to start recording. Your browser may not support this feature.'
          });
        }
      })
      .catch(error => {
        console.error('Error accessing microphone for recording:', error);
        this.isRecording = false;

        let errorMessage = '';

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          errorMessage = 'Recording permission was denied. Please allow microphone access in your browser settings.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
          errorMessage = 'No microphone found. Please connect a microphone and try again.';
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
          errorMessage = 'Your microphone is being used by another application.';
        } else {
          errorMessage = `Recording error: ${error.message || error.name || 'Unknown error'}`;
        }

        this.messageService.add({
          severity: 'error',
          summary: 'Microphone Error',
          detail: errorMessage
        });
      });
  }

  stopRecording(): void {
    try {
      if (this.mediaRecorder && this.isRecording) {
        // First set the flag to prevent duplicate stops
        this.isRecording = false;

        // Stop recording
        if (this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.stop();
        }

        // Clear timers
        if (this.recordingTimer) {
          clearInterval(this.recordingTimer);
          this.recordingTimer = null;
        }

        // Release audio stream
        if (this.audioStream) {
          this.audioStream.getTracks().forEach(track => track.stop());
          this.audioStream = null;
        }
      }
    } catch (err) {
      console.error('Error stopping recording:', err);
      // Make sure we properly clean up even if errors occur
      this.isRecording = false;
      this.releaseAudioResources();
    }
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  }

  togglePlayAudio(): void {
    if (!this.audio || !this.audioPlayerRef) return;

    const audioElement = this.audioPlayerRef.nativeElement;

    if (audioElement.paused) {
      // Reset to beginning if the audio ended
      if (audioElement.ended) {
        audioElement.currentTime = 0;
      }

      // Play with error handling
      audioElement.play()
        .then(() => {
          this.isPlaying = true;
        })
        .catch(error => {
          console.error('Error playing audio:', error);
          this.isPlaying = false;

          this.messageService.add({
            severity: 'error',
            summary: 'Playback Error',
            detail: 'Failed to play audio file.'
          });
        });
    } else {
      // Pause audio
      audioElement.pause();
      this.isPlaying = false;
    }
  }

  onAudioEnded(): void {
    this.isPlaying = false;
  }

  removeSelectedFile(): void {
    this.image = null;
    this.imageFile = null;
    this.showImageInput = false;
  }

  removeSelectedAudio(): void {
    // First stop recording if in progress
    this.stopRecording();

    // Stop playing if currently playing
    if (this.audioPlayerRef?.nativeElement) {
      this.audioPlayerRef.nativeElement.pause();
    }

    // Release object URL to prevent memory leaks
    if (this.audio) {
      URL.revokeObjectURL(this.audio);
    }

    // Reset all audio-related properties
    this.audio = null;
    this.audioFile = null;
    this.showVoiceInput = false;
    this.audioDuration = 0;
    this.isPlaying = false;
    this.audioChunks = [];
    this.currentRecordingTime = 0;

    // Release all resources
    this.releaseAudioResources();
  }

  addQuestionSet(): void {
    // Add a new question set with the next index
    const newIndex = this.questionSets.length > 0
      ? Math.max(...this.questionSets) + 1
      : 0;
    this.questionSets.push(newIndex);
  }


  // This checks if we should show the "Add Question" button
  get shouldShowAddQuestionButton(): boolean {
    return this.showImageInput || this.showQuestionParagraph || this.showVoiceInput;
  }

  getRelatedContentText(): string {
    const elements = [];
    if (this.showImageInput) elements.push('image');
    if (this.showVoiceInput) elements.push('voice recording');
    if (this.showQuestionParagraph) elements.push('paragraph');

    if (elements.length > 1) {
      const lastElement = elements.pop();
      return `above ${elements.join(', ')} and ${lastElement}`;
    } else if (elements.length === 1) {
      return `above ${elements[0]}`;
    } else {
      return ''; // Default case, though this shouldn't be reached due to shouldShowAddQuestionButton
    }
  }


  //create assignment (change status)  'UPCOMING' --> 'PENDING'

  // createAssignment(){
  //   if(this.assignmentId){
  //     this.loading = true;
  //     this.lessonAssignmentService.changeAssignmentStatus('PENDING' ,this.assignmentId )
  //       .subscribe({
  //         next: response => {
  //             this.loading = false;
  //             this.statusType = 'PENDING';
  //             this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
  //         },
  //         error: error => {
  //           this.loading = false;
  //           console.log('error', error)
  //           this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
  //         }
  //       });
  //   }
  //
  // }
}
