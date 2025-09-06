import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
import {InstructorService} from '../../../../../../../../../../services/trainer/instructor.service';
import {MessageService} from 'primeng/api';
import {PaymentService} from '../../../../../../../../../../services/payment/payment.service';

@Component({
  selector: 'app-course-access',
  imports: [FormsModule, ToggleSwitch],
  templateUrl: './course-access.component.html',
  styleUrl: './course-access.component.scss',
  standalone:true
})
export class CourseAccessComponent implements OnInit{

  @Input() selectedUser:any;
  @Output() reloadTable = new EventEmitter<void>();

  checked: boolean = false;

  constructor(
    private messageService:MessageService,
    private paymentService:PaymentService

  ) {
  }

  ngOnInit(): void {
    // console.log( 'selected User stetus' , this.selectedUser )
  }

  onToggleChange(){
    this.paymentService.verifyPayment(this.selectedUser?.orderPaymentDetailDTO?.orderId).subscribe({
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
