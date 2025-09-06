import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
import {FAQService} from '../../../../../../../../services/FAQ/faq.service';
import {MessageService} from 'primeng/api';

@Component({
  selector: 'app-faq-status',
  imports: [FormsModule, ToggleSwitch],
  templateUrl: './faq-status.component.html',
  styleUrl: './faq-status.component.scss',
  standalone:true
})
export class FaqStatusComponent implements OnInit{

  @Input() selectedFaq:any;
  @Output() reloadTable = new EventEmitter<void>();

  checked: boolean = false;

  constructor(
    private fAQService:FAQService,
    private messageService:MessageService

  ) {
  }

  ngOnInit(): void {
    // console.log( 'selected User stetus' , this.selectedUser )
    this.checked = this.selectedFaq?.activeStatus;
  }

  onToggleChange(){
    this.fAQService.changeFAQStatus(this.selectedFaq.faqId).subscribe({
      next: response => {
        this.reloadTable.emit();
        this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
      },
      error: error => {
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
      }
    });
  }

}
