import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../admin-header/admin-header.component';
import {
  BreakCrumbForLmsComponent
} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import { TabViewModule } from 'primeng/tabview';
import { CommonModule } from '@angular/common';

import {AllStudentsComponent} from './inner-items/all-students/all-students.component';
import {Router, RouterOutlet} from '@angular/router';
import {OutstandingPaymentsListComponent} from '../payament-req-management/inner-items/outstanding-payments-list/outstanding-payments-list.component';

@Component({
  selector: 'app-student-management',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    TabViewModule, CommonModule, RouterOutlet
  ],
  templateUrl: './student-management.component.html',
  styleUrl: './student-management.component.scss',
  standalone:true
})
export class StudentManagementComponent implements OnInit {
  activeTabIndex: number = 0;

  constructor(   private router:Router
  ) {}

  ngOnInit() {

    const currentUrl = this.router.url;
    if (currentUrl.includes('outstanding-payments-list')) {
      this.activeTabIndex = 2;
    }
    else if (currentUrl.includes('assignment-request-list')) {
      this.activeTabIndex = 1;
    } else {
      this.activeTabIndex = 0;
    }
  }

  handleTabChange(event: any) {
    // Navigate to the appropriate route based on the selected tab
    if (event.index === 0) {
      this.router.navigate(['/dashboard/process/admin/student-management/list']);
    } else if (event.index === 1) {
      this.router.navigate(['/dashboard/process/admin/student-management/assignment-request-list']);
    }
    else if (event.index === 2) {
      this.router.navigate(['/dashboard/process/admin/student-management/outstanding-payments-list']);
    }
  }

}
