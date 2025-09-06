import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import {NgClass, NgIf} from '@angular/common';

import {MessageService} from 'primeng/api';
import {RequestApplicationRoleDTO} from '../../../../../../../../dto/request-application-role-dto';
import {PrograssSpinnerComponent} from '../../../../../../../../components/prograss-spinner/prograss-spinner.component';
import {ApplicationUserRoleService} from '../../../../../../../../services/user-role/application-user-role.service';
import {FAQService} from '../../../../../../../../services/FAQ/faq.service';
import {RequestFAQDTO} from '../../../../../../../../dto/request-faqdto';
import {Textarea} from 'primeng/textarea';

@Component({
  selector: 'app-new-faq',
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    NgIf,
    PrograssSpinnerComponent,
    // NgClass,
    Textarea
  ],
  templateUrl: './new-faq.component.html',
  styleUrl: './new-faq.component.scss',
  standalone:true
})
export class NewFaqComponent implements OnInit {
  @Output() submitFAQRole = new EventEmitter<void>();

  faqForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private messageService:MessageService,
    private fAQService:FAQService

  ) {

    this.faqForm = this.fb.group({
    question: ['', Validators.required],
    answer: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.faqForm.valid) {
      this.loading = true;

      const dto :RequestFAQDTO  = {
        question : this.faqForm.get('question')?.value,
        answer : this.faqForm.get('answer')?.value,
      }
      this.fAQService.createFAQ(dto)
        .subscribe({
          next: response => {
            this.loading = false;
            this.faqForm.reset();
            this.submitFAQRole.emit();
            this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
          },
          error: error  => {
            this.loading = false;
            console.log('error',error)
            this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
          }
        });

    } else {
      this.loading = false;
      this.faqForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.faqForm.reset();
  }

  ngOnInit(): void {
  }
}
