import {Component, EventEmitter, Input, OnInit, Output, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule} from '@angular/forms';
import {CalendarModule} from 'primeng/calendar';
import {InputNumberModule} from 'primeng/inputnumber';
import {ToggleSwitchModule} from 'primeng/toggleswitch';
import {TooltipModule} from 'primeng/tooltip';
import {ButtonModule} from 'primeng/button';
import {TooltipDirective} from 'ngx-bootstrap/tooltip';
import {Divider} from 'primeng/divider';
import {
  PrograssSpinnerComponent
} from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {LessonAssignmentService} from '../../../../../../../../../../services/assignment/lesson-assignment.service';
import {RequestLessonAssignmentDTO} from '../../../../../../../../../../dto/request-lesson-assignment-dto';
import {MessageService} from 'primeng/api';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-cofugurations-table',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CalendarModule,
    InputNumberModule,
    ToggleSwitchModule,
    TooltipModule,
    ButtonModule,
    // TooltipDirective,
    FormsModule,
    Divider,
    PrograssSpinnerComponent
  ],
  templateUrl: './cofugurations-table.component.html',
  styleUrl: './cofugurations-table.component.scss',
  standalone: true
})
export class CofugurationsTableComponent implements OnInit {
  @Output() emitaAsignmentId = new EventEmitter<string>();
  @Output() emitStatusType = new EventEmitter<string>();
  @Input() assId = '';
  @Input() lessonId = '';

  settingsForm!: FormGroup;
  value: any;
  loading = false;
  assignmentId = '';
  isCreatedAssignment = false;
  // Store initial values
  originalValues!: RequestLessonAssignmentDTO;
  intakeId = signal('')

  constructor(
    private fb: FormBuilder,
    private lessonAssignmentService: LessonAssignmentService,
    private messageService: MessageService,
    private route: ActivatedRoute
  ) {
    const intakeId = this.route.snapshot.paramMap.get('intakeId')

    if (intakeId != null) {
      this.intakeId.set(intakeId);
    }
    // console.log(this.intakeId())
  }

  ngOnInit() {
    this.assignmentId = this.assId;
    this.settingsForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      time: [null, Validators.required],
      passValue: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      backwardsAvailable: [false],
      halfMarksMultiple: [false],
      finalAssignment: [false]
    });
    this.getConfigDataById();
  }


  getConfigDataById() {
    if (this.assignmentId && !this.lessonId) {
      this.loading = true;
      this.lessonAssignmentService.getAssignmentById(this.assignmentId)
        .subscribe({
          next: response => {
            // console.log('res', response);
            this.loading = false;
            this.emitStatusType.emit(response?.data?.statusType);
            this.originalValues = {
              title: response?.data?.title,
              description: response?.data?.description,
              time: response?.data?.time,
              passValue: response?.data?.passValue,
              backwardAvailable: response?.data?.backwardAvailable,
              halfMarksForMultipleAnswers: response?.data?.halfMarksForMultipleAnswers,
              finalAssignment: response?.data?.finalAssignment,
            };

            this.settingsForm.patchValue({
              title: this.originalValues?.title,
              description: this.originalValues?.description,
              time: this.originalValues?.time,
              passValue: this.originalValues?.passValue,
              backwardsAvailable: this.originalValues?.backwardAvailable,
              halfMarksMultiple: this.originalValues?.halfMarksForMultipleAnswers,
              finalAssignment: this.originalValues?.finalAssignment
            });

            // this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          },
          error: error => {
            this.loading = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }
  }


  onSubmit() {
    const dto: RequestLessonAssignmentDTO = {
      title: this.settingsForm.get('title')?.value,
      description: this.settingsForm.get('description')?.value,
      time: this.settingsForm.get('time')?.value,
      passValue: this.settingsForm.get('passValue')?.value,
      backwardAvailable: this.settingsForm.get('backwardsAvailable')?.value,
      halfMarksForMultipleAnswers: this.settingsForm.get('halfMarksMultiple')?.value,
      finalAssignment: this.settingsForm.get('finalAssignment')?.value,
    }

    if (this.settingsForm.invalid && this.lessonId) {
      this.settingsForm.markAllAsTouched(); // mark fields so errors show
      return;
    } else if (!this.isCreatedAssignment && !this.assignmentId) {  // create assignment

      // console.log( 'dto', dto )

      this.lessonAssignmentService.createAssignment(this.lessonId, this.intakeId(), dto)
        .subscribe({
          next: response => {
            this.originalValues = dto;
            // console.log('original values ', this.originalValues);
            this.loading = false;
            // console.log('response', response?.data)
            this.emitaAsignmentId.emit(response?.data);
            this.assignmentId = response?.data;
            this.isCreatedAssignment = true;
            this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          },
          error: error => {
            this.loading = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });

    } else if (this.isFormModified()) { //update assignment
      this.lessonAssignmentService.updateAssignment(this.assignmentId, dto)
        .subscribe({
          next: response => {
            this.originalValues = dto;
            // console.log('original values ', this.originalValues);
            this.loading = false;
            // console.log('response', response)
            // this.emitaAsignmentId.emit('response');
            // this.assignmentId = response?.data;
            // this.isCreatedAssignment = true;
            this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          },
          error: error => {
            this.loading = false;
            console.log('error', error)
            this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
          }
        });
    }
  }

  isFormModified(): boolean {
    if (!this.originalValues || !this.settingsForm) {
      return false;
    }

    const currentValues: RequestLessonAssignmentDTO = {
      title: this.settingsForm.get('title')?.value,
      description: this.settingsForm.get('description')?.value,
      time: this.settingsForm.get('time')?.value,
      passValue: this.settingsForm.get('passValue')?.value,
      backwardAvailable: this.settingsForm.get('backwardsAvailable')?.value,
      halfMarksForMultipleAnswers: this.settingsForm.get('halfMarksMultiple')?.value,
      finalAssignment: this.settingsForm.get('finalAssignment')?.value,
    };

    return (Object.keys(currentValues) as (keyof RequestLessonAssignmentDTO)[]).some(
      key => currentValues[key] !== this.originalValues[key]
    );
  }

}
