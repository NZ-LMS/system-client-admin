import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup, ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BreakCrumbForLmsComponent } from '../../../../../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import { AdminHeaderComponent } from '../../../../../admin-header/admin-header.component';
import { Divider } from 'primeng/divider';
import { IconField } from 'primeng/iconfield';
import { DatePicker } from 'primeng/datepicker';
import { InputText } from 'primeng/inputtext';
import {NgForOf, NgIf, NgStyle} from '@angular/common';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { PrograssSpinnerComponent } from '../../../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import { MessageService } from 'primeng/api';
import { IntakeService } from '../../../../../../../../../../services/intake/intake.service';
import { CourseService } from '../../../../../../../../../../services/course-service/course.service';
import {IntakeInstallmentService} from '../../../../../../../../../../services/installment/intake-installment.service';
import {RequestIntakeInstalmentDTO} from '../../../../../../../../../../dto/request-intake-instalment-dto';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {Dialog} from 'primeng/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-instalments',
  templateUrl: './manage-instalments.component.html',
  styleUrl: './manage-instalments.component.scss',
  standalone: true,
  imports: [
    BreakCrumbForLmsComponent,
    AdminHeaderComponent,
    Divider,
    IconField,
    DatePicker,
    InputText,
    ReactiveFormsModule,
    NgIf,
    NgStyle,
    NgxIntlTelInputModule,
    PrograssSpinnerComponent,
    NgForOf,
    DeleteDialogContentComponent,
    Dialog
  ]
})
export class ManageInstalmentsComponent implements OnInit, OnChanges {
  @Input() selectedIntake: any;
  @Output() updatedIntake = new EventEmitter<void>();
  @Output() closeNewIntake = new EventEmitter<void>();

  updateIntakeForm!: FormGroup;
  loading: boolean = false;
  headerText: string = '';
  instalmentEnabled = false;
  instalmentDataById :any;
  visibleDeleteInstalmentDialogBox = false;

  // Manage instalment display info
  courseName: string = '';
  intake: string = '';
  courseId: string = '';
  coursePrice: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private messageService: MessageService,
    private intakeService: IntakeService,
    private courseService: CourseService,
    private intakeInstallmentService:IntakeInstallmentService,
    private router: Router
  ) {
    this.updateIntakeForm = this.fb.group({
      instalments: this.fb.array([])
    });
    this.instalments.push(this.createInstalmentGroup(1));


    this.route.paramMap.subscribe((params) => {
      this.courseName = params.get('courseName') || '';
      this.intake = params.get('intake') || '';
      this.courseId = params.get('id') || '';
      this.coursePrice = params.get('price') || '';
      this.instalmentEnabled = params.get('instalmentEnabled') === 'true';
      this.headerText = `${this.courseName} / ${this.intake}`;
    });
  }

  ngOnInit(): void {
    // console.log('Instalemts',this.instalmentEnabled)
    this.getInstalmentData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedIntake'] && changes['selectedIntake'].currentValue) {
      // console.log('selected Intake',this.selectedIntake);
      this.setInitialInstalment();
    }
  }

  get instalments(): FormArray {
    return this.updateIntakeForm.get('instalments') as FormArray;
  }

  createInstalmentGroup(instalmentNumber?: number): FormGroup {
    const number = instalmentNumber ?? this.instalments?.length + 1 ?? 1;
    return this.fb.group({
      instalmentNumber: [number],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      price: [null, Validators.required]
    });
  }


  addInstalment(): void {
    const nextNumber = this.instalments.length + 1;
    this.instalments.push(this.createInstalmentGroup());
  }

  // setInitialInstalment(): void {
  //   this.instalments.clear();
  //   this.instalments.push(
  //     this.fb.group({
  //       instalmentNumber: [1],  // manually set to 1
  //       startDate: this.selectedIntake?.intakeStartDate
  //         ? new Date(this.selectedIntake.intakeStartDate)
  //         : null,
  //       endDate: this.selectedIntake?.intakeEndDate
  //         ? new Date(this.selectedIntake.intakeEndDate)
  //         : null,
  //       price: this.selectedIntake?.price || null
  //     })
  //   );
  // }

  setInitialInstalment(): void {
    if (!this.instalmentDataById || this.instalmentDataById.length === 0) return;

    this.instalments.clear();
    this.instalmentDataById.forEach((inst: any, index: number) => {
      this.instalments.push(
        this.fb.group({
          instalmentNumber: [inst.installmentNumber || index + 1],
          startDate: inst.startDate ? new Date(inst.startDate) : null,
          endDate: inst.endDate ? new Date(inst.endDate) : null,
          price: inst.amount || null
        })
      );
    });
  }


  removeInstalment(index: number): void {
    this.instalments.removeAt(index);
  }

  isFormChanged(): boolean {
    // This can be customized to track changes for all instalments
    return this.updateIntakeForm.dirty;
  }

  formatDate(date: Date): string {
    return date?.toISOString().split('T')[0];
  }

  submit(){
    if(this.instalmentEnabled){
      this.updateInstalment()
    }
    else{
      this.createInstalment();
    }
  }

  createInstalment(): void {
    if (this.updateIntakeForm.invalid) {
      this.updateIntakeForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    // console.log('Instalment form values:', this.updateIntakeForm.value);

    const intakeId = this.courseId; // use actual courseId

    const dtoList: RequestIntakeInstalmentDTO[] = this.updateIntakeForm.value.instalments.map((item: any) => ({
      // installmentId: "",
      installmentNumber: item.instalmentNumber,
      startDate: item.startDate.toISOString().split('T')[0], // 'YYYY-MM-DD'
      endDate: item.endDate.toISOString().split('T')[0],
      amount: item.price,
    }));

    // console.log('Mapped DTO list:', dtoList);

    this.intakeInstallmentService.createInstallments(intakeId , dtoList).subscribe({
      next: (response) => {
        this.loading = false;
        this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
      },
      error: (error) => {
        this.loading = false;
        console.error('error', error);
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message  });
      }
    });

    // You can map and send to API here
  }

  updateInstalment(): void {
    if (this.updateIntakeForm.invalid && this.instalmentEnabled) {
      this.updateIntakeForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const intakeId = this.courseId;
    const instalments = this.updateIntakeForm.value.instalments;

    // console.log('Instalment form values:', instalments);

    const dtoList = this.mapInstalmentsWithPropertyId();
    // console.log('Mapped DTO list:', dtoList);

    this.intakeInstallmentService.updateInstallments(intakeId, dtoList).subscribe({
      next: (response) => {
        this.loading = false;
        this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
      },
      error: (error) => {
        this.loading = false;
        console.error('Update error:', error);
        this.messageService.add({ severity: 'warn', summary: 'Error', detail: error?.error?.message || 'Update failed' });
      },
    });
  }

  mapInstalmentsWithPropertyId(): RequestIntakeInstalmentDTO[] {
    const instalments = this.updateIntakeForm.value.instalments;

    return instalments.map((item: any) => {
      const match = this.instalmentDataById.find(
        (data: any) => data.installmentNumber === item.instalmentNumber
      );
      return {
        installmentId: match?.propertyId || '', // get from instalmentDataById
        installmentNumber: item.instalmentNumber,
        startDate: this.formatDate(item.startDate),
        endDate: this.formatDate(item.endDate),
        amount: item.price,
      };
    });
  }


  closeDialog(): void {
    this.closeNewIntake.emit();
    this.updateIntakeForm.reset();
  }

  resetForm(): void {
    this.updateIntakeForm.reset();
  }

  getInstalmentData(){
    if(this.instalmentEnabled && this.courseId){
      this.loading = true;
      this.intakeInstallmentService.getInstallmentsByIntake(this.courseId)
        .subscribe({
          next: (response) => {
            // console.log('getById',response)
            this.instalmentDataById = response?.data;
            // console.log( this.instalmentDataById)
            this.setInitialInstalment();
            this.loading = false;
            this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
          },
          error: (error) => {
            this.loading = false;
            console.error('error', error);
            this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message  });
          }
        });
    }
  }

  isFormDataChanged(): boolean {
    if (!this.instalmentDataById || !Array.isArray(this.instalmentDataById)) return false;

    // Normalize fetched data
    const original = this.instalmentDataById.map((item: any) => ({
      instalmentNumber: item.installmentNumber,
      startDate: this.formatDate(new Date(item.startDate)),
      endDate: this.formatDate(new Date(item.endDate)),
      price: item.amount
    }));

    // Normalize current form data
    const current = this.updateIntakeForm.value.instalments.map((item: any) => ({
      instalmentNumber: item.instalmentNumber,
      startDate: this.formatDate(new Date(item.startDate)),
      endDate: this.formatDate(new Date(item.endDate)),
      price: item.price
    }));

    // Compare by stringifying (good for simple objects)
    return JSON.stringify(original) !== JSON.stringify(current);
  }


  deleteInstallemnt(){
    this.visibleDeleteInstalmentDialogBox = true;
  }

  canselDelete(){
    this.visibleDeleteInstalmentDialogBox = false;
  }

  deleteIns(){
    this.loading = true;
    this.intakeInstallmentService.deleteInstallment(this.courseId)
      .subscribe({
        next: (response) => {
          this.visibleDeleteInstalmentDialogBox = false;
          this.loading = false;
          this.router.navigate(['/dashboard/process/admin/intake-management/context']);
          this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
        },
        error: (error) => {
          this.loading = false;
          console.error('error', error);
          this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message  });
        }
      });
  }


}
