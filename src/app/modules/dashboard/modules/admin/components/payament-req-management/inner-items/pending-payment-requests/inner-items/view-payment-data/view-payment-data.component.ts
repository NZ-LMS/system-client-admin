import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {StudentService} from '../../../../../../../../../../services/student/student.service';
import {MessageService} from 'primeng/api';
import {NgForOf, NgIf} from '@angular/common';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-view-payment-data',
  imports: [
    NgForOf,
    NgIf,
    DividerModule
  ],
  templateUrl: './view-payment-data.component.html',
  styleUrl: './view-payment-data.component.scss',
  standalone:true
})
export class ViewPaymentDataComponent implements OnInit , OnChanges{

  @Input() paymentData:any;

  loading = false;
  paymentSlip:any;

  constructor(
    private studentService:StudentService,
    private messageService:MessageService
  ) {
  }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['paymentData'] && changes['paymentData'].currentValue) {
      console.log('selected payment is (onchnage)', this.paymentData.paymentSlip);
      this.paymentSlip = this.paymentData.paymentSlip;
    }
  }


}
