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
import { PrograssSpinnerComponent} from '../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import { IntakeService} from '../../../../../../../../services/intake/intake.service';
import { RequestIntakeDTO} from '../../../../../../../../dto/request-intake-dto';
import { DatePicker } from 'primeng/datepicker';

import {FAQService} from '../../../../../../../../services/FAQ/faq.service';
import {RequestFAQDTO} from '../../../../../../../../dto/request-faqdto';
import {Textarea} from 'primeng/textarea';

@Component({
  selector: 'app-update-faq',
  imports: [
    // NgClass,
    NgIf,
    FormsModule,
    ReactiveFormsModule,
    // InputIcon,
    // IconField,
    // InputText,
    // AutoComplete,
    // Message,
    NgxIntlTelInputModule,
    PrograssSpinnerComponent,
    // DatePicker,
    // NgStyle,
    Textarea
  ],
  templateUrl: './update-faq.component.html',
  styleUrl: './update-faq.component.scss',
  standalone:true
})
export class UpdateFaqComponent implements OnInit , OnChanges{
  @Input() selectedFaq: any;
  @Output() updatedFaq = new EventEmitter<void>();
  @Output() closeNewFaq = new EventEmitter<void>();

  updateFaqForm!: FormGroup;
  loading: boolean = false;

  // Store initial values
  originalValues = {
    question: '',
    answer: '',
  };


  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private fAQService: FAQService,
  ) {

    this.updateFaqForm = this.fb.group({
      question: [null, Validators.required],
      answer: [null, Validators.required],
    });

  }

  ngOnInit(): void {
    // console.log('selected intake' ,  this.selectedFaq);

  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedFaq'] && changes['selectedFaq'].currentValue) {
      // console.log('selected faq is (onchnage)', this.selectedFaq);
      this.setValues();
    }
  }

  setValues(): void {
    this.originalValues = {
      question: this.selectedFaq?.question,
      answer: this.selectedFaq?.answer,
    };

    // console.log('original values', this.originalValues);

    this.updateFaqForm.patchValue({
      question: this.originalValues.question,
      answer: this.originalValues.answer,

    });
  }

  updateAdmin(): void {
    // console.log('click');
    if (this.updateFaqForm.valid &&  this.selectedFaq?.faqId ) {
      this.loading = true;

      const dto: RequestFAQDTO = {
        question: this.updateFaqForm.value.question,
        answer:this.updateFaqForm.value.answer,
      };
      // console.log('faq dto',dto);
      this.fAQService.updateFAQ(this.selectedFaq?.faqId, dto).subscribe({
        next: (response) => {
          this.loading = false;
          this.updateFaqForm.reset();
          this.updatedFaq.emit();
          this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
        },
        error: (error) => {
          this.loading = false;
          console.error('error', error);
          this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.data[0] });
        }
      });
    } else {
      this.updateFaqForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.updateFaqForm.reset();
    this.setValues();
  }

  closeDialog() {
    this.closeNewFaq.emit();
    this.updateFaqForm.reset();
  }

  isFormChanged(): boolean {
    const current = this.updateFaqForm.value;
    const isAnswerChanged = current.answer !== this.originalValues.answer;
    const isQuestionChanged = current.seats !== this.originalValues.question;

    return (
      isAnswerChanged ||
      isQuestionChanged
    );
  }
}
