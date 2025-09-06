import {
  Component,
  EventEmitter,
  OnInit,
  Output
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgClass, NgIf } from '@angular/common';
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
  selector: 'app-new-intake',
  standalone: true,
  templateUrl: './new-intake.component.html',
  styleUrl: './new-intake.component.scss',
  imports: [
    // NgClass,
    NgIf,
    FormsModule,
    ReactiveFormsModule,
    // InputIcon,
    IconField,
    InputText,
    AutoComplete,
    // Message,
    NgxIntlTelInputModule,
    PrograssSpinnerComponent,
    DatePicker
  ]
})
export class NewIntakeComponent implements OnInit {
  @Output() createNewIntake = new EventEmitter<void>();
  @Output() closeNewIntake = new EventEmitter<void>();

  newIntakeForm!: FormGroup;
  loading: boolean = false;

  firstCourseName = '';
  coursePlaceholder: string = 'Select Course';

  searchText = '';
  allCourses: any[] = [];
  filteredCourses: any[] = [];

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private intakeService: IntakeService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.newIntakeForm = this.fb.group({
      intakeName: ['', Validators.required],
      seats: ['', Validators.required],
      startDate: new FormControl<Date | null>(null, Validators.required),
      endDate: new FormControl<Date | null>(null, Validators.required),
      price: ['', Validators.required],
      selectedCourse: [null, Validators.required]
    });

    this.getCourses(); // Load initial courses
  }

  getCourses() {
    this.courseService.getAll().subscribe({
      next: (response) => {
        this.allCourses = response?.data || [];
        // console.log('all courses', this.allCourses);
        this.filteredCourses = this.allCourses;
        this.firstCourseName = this.allCourses[0]?.name;
        this.coursePlaceholder = this.coursePlaceholder + " ("+  this.firstCourseName +")" ;
      },
      error: (error) => {
        console.error('error', error);
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

  filterCourses(event: any) {
    const query = event.query.toLowerCase();
    this.filteredCourses = this.allCourses.filter(course =>
      course.name.toLowerCase().includes(query)
    );
  }

  createAdmin(): void {
    // console.log('click');
    if (this.newIntakeForm.valid) {
      this.loading = true;

      const selectedCourse = this.newIntakeForm.value.selectedCourse;

      const dto: RequestIntakeDTO = {
        name: this.newIntakeForm.value.intakeName,
        intakeStartDate: this.formatDate(this.newIntakeForm.value.startDate),
        intakeEndDate: this.formatDate(this.newIntakeForm.value.endDate),
        availableSeats: this.newIntakeForm.value.seats,
        courseId: selectedCourse?.propertyId || '',
        price: this.newIntakeForm.value.price,
      };

      this.intakeService.createIntake(dto).subscribe({
        next: (response) => {
          this.loading = false;
          this.newIntakeForm.reset();
          this.createNewIntake.emit();
          this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
        },
        error: (error) => {
          this.loading = false;
          console.error('error', error);
          this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.data[0] });
        }
      });
    } else {
      this.newIntakeForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.newIntakeForm.reset();
  }

  private formatDate(date: Date): string {
    return date?.toISOString().split('T')[0];
  }

  closeDialog() {
    this.closeNewIntake.emit();
    this.newIntakeForm.reset();
  }
}
