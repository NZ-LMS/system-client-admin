import {
  Component,
  EventEmitter, Input, OnChanges,
  OnInit,
  Output, SimpleChanges
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {NgClass, NgIf, NgStyle} from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputIcon } from 'primeng/inputicon';
import { IconField } from 'primeng/iconfield';
import { InputText } from 'primeng/inputtext';
import { AutoComplete } from 'primeng/autocomplete';
import { NgxIntlTelInputModule, CountryISO, PhoneNumberFormat, SearchCountryField } from 'ngx-intl-tel-input';
import { Message } from 'primeng/message';
import { MessageService } from 'primeng/api';
import { PrograssSpinnerComponent } from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import { IntakeService } from '../../../../../../../../../../services/intake/intake.service';
import { RequestIntakeDTO } from '../../../../../../../../../../dto/request-intake-dto';
import { DatePicker } from 'primeng/datepicker';
import { CourseService } from '../../../../../../../../../../services/course-service/course.service';


@Component({
  selector: 'app-update-intake',
  imports: [
    // NgClass,
    NgIf,
    FormsModule,
    ReactiveFormsModule,
    // InputIcon,
    IconField,
    InputText,
    // AutoComplete,
    // Message,
    NgxIntlTelInputModule,
    PrograssSpinnerComponent,
    DatePicker,
    NgStyle
  ],
  templateUrl: './update-intake.component.html',
  styleUrl: './update-intake.component.scss',
  standalone:true
})
export class UpdateIntakeComponent implements OnInit , OnChanges{
  @Input() selectedIntake: any;
  @Output() updatedIntake = new EventEmitter<void>();
  @Output() closeNewIntake = new EventEmitter<void>();

  updateIntakeForm!: FormGroup;
  loading: boolean = false;

  // Store initial values
  originalValues = {
    courseName: '',
    intakeName: '',
    seats:'',
    startDate:'',
    endDate:'',
    price:''
  };


  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private intakeService: IntakeService,
    private courseService: CourseService
  ) {

    this.updateIntakeForm = this.fb.group({
      selectedCourse: [null, Validators.required],
      intakeName: [null, Validators.required],
      seats: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      price: [null, Validators.required],
    });

  }

  ngOnInit(): void {
    // console.log('selected intake' ,  this.selectedIntake);

  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedIntake'] && changes['selectedIntake'].currentValue) {
      // console.log('selected user is (onchnage)', this.selectedIntake);
      this.setValues();
    }
  }

  setValues(): void {
    this.originalValues = {
      courseName: this.selectedIntake?.courseName,
      intakeName: this.selectedIntake?.name,
      seats:this.selectedIntake?.availableSeats,
      startDate:this.selectedIntake?.intakeStartDate,
      endDate:this.selectedIntake?.intakeEndDate,
      price:this.selectedIntake?.price,
    };

    // console.log('original values', this.originalValues);

    this.updateIntakeForm.patchValue({
      intakeName: this.originalValues.intakeName,
      selectedCourse: this.originalValues.courseName,
      seats: this.originalValues.seats,
      startDate: this.originalValues.startDate ? new Date(this.originalValues.startDate) : null,
      endDate: this.originalValues.endDate ? new Date(this.originalValues.endDate) : null,
      price: this.originalValues.price,

    });
  }

  createAdmin(): void {
    // console.log('click');
    if (this.updateIntakeForm.valid &&  this.selectedIntake?.propertyId ) {
      this.loading = true;

      const dto: RequestIntakeDTO = {
        name: this.updateIntakeForm.value.intakeName,
        intakeStartDate: this.formatDate(this.updateIntakeForm.value.startDate),
        intakeEndDate: this.formatDate(this.updateIntakeForm.value.endDate),
        availableSeats: this.updateIntakeForm.value.seats,
        courseId: this.selectedIntake?.courseId || '',
        price: this.updateIntakeForm.value.price,
      };

      // console.log('dto',dto);

      this.intakeService.updateIntake(this.selectedIntake.propertyId, dto).subscribe({
        next: (response) => {
          this.loading = false;
          this.updateIntakeForm.reset();
          this.updatedIntake.emit();
          this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
        },
        error: (error) => {
          this.loading = false;
          console.error('error', error);
          this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.data[0] });
        }
      });
    } else {
      this.updateIntakeForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.updateIntakeForm.reset();
  }

  private formatDate(date: Date): string {
    return date?.toISOString().split('T')[0];
  }

  closeDialog() {
    this.closeNewIntake.emit();
    this.updateIntakeForm.reset();
  }


  isFormChanged(): boolean {
    const current = this.updateIntakeForm.value;


    const isNameChanged = current.intakeName !== this.originalValues.intakeName;
    const isSeatsChanged = current.seats !== this.originalValues.seats;
    const isPriceChanged = current.price !== this.originalValues.price;

    const isStartDateChanged =
      new Date(current.startDate).toISOString().split('T')[0] !==
      new Date(this.originalValues.startDate).toISOString().split('T')[0];

    const isEndDateChanged =
      new Date(current.endDate).toISOString().split('T')[0] !==
      new Date(this.originalValues.endDate).toISOString().split('T')[0];

    return (

      isNameChanged ||
      isSeatsChanged ||
      isPriceChanged ||
      isStartDateChanged ||
      isEndDateChanged
    );
  }

}
