import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../admin-header/admin-header.component';
import {
  BreakCrumbForLmsComponent
} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import { TabViewModule } from 'primeng/tabview';
import { CommonModule } from '@angular/common';

import {Router, RouterOutlet} from '@angular/router';


@Component({
  selector: 'app-payament-req-management',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    TabViewModule, CommonModule, RouterOutlet
  ],
  templateUrl: './payament-req-management.component.html',
  styleUrl: './payament-req-management.component.scss',
  standalone:true
})
export class PayamentReqManagementComponent implements OnInit {
  activeTabIndex: number = 0;

  constructor(   private router:Router
  ) {}

  ngOnInit() {

    const currentUrl = this.router.url;
  if (currentUrl.includes('pending-request-list')) {
      this.activeTabIndex = 0;
    }
  else if (currentUrl.includes('outstanding-payments-list')){
    this.activeTabIndex = 1;
  }

  }

  handleTabChange(event: any) {
    // Navigate to the appropriate route based on the selected tab
    if (event.index === 0) {
      this.router.navigate(['/dashboard/process/admin/payment-management/pending-request-list']);
      } else if (event.index === 1) {
      this.router.navigate(['/dashboard/process/admin/payment-management/outstanding-payments-list']);
    }

  }

}
