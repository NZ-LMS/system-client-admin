import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {MessageService} from 'primeng/api';
import {NgForOf, NgIf} from '@angular/common';
import { DividerModule } from 'primeng/divider'
import {FAQService} from '../../../../../../../../services/FAQ/faq.service';


@Component({
  selector: 'app-view-faq',
  imports: [
    // NgForOf,
    // NgIf,
    DividerModule
  ],
  templateUrl: './view-faq.component.html',
  styleUrl: './view-faq.component.scss',
  standalone:true
})
export class ViewFaqComponent implements OnInit , OnChanges{

  @Input() selectedFaq:any;

  loading = false;
  faqId = '';
  faqData:any;

  constructor(
    private messageService:MessageService,
    private fAQService:FAQService
  ) {
  }

  ngOnInit(): void {
    // console.log('open')
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedFaq'] && changes['selectedFaq'].currentValue) {
      // console.log('selected faq is (onchnage)', this.selectedFaq);
      this.faqId =this.selectedFaq?.faqId;
      this.getFaqById();
    }
  }

  getFaqById(){
    if(this.faqId){
      this.fAQService.getFAQById(this.faqId).subscribe({
        next: response => {
          this.loading = false;
          // console.log('res',response?.data);
          this.faqData = response?.data;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
    }
  }
}

