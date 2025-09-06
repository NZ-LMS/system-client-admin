import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../admin-header/admin-header.component';
import {
  BreakCrumbForLmsComponent
} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import { TabViewModule } from 'primeng/tabview';
import { CommonModule } from '@angular/common';
import {UserRolesComponent} from '../user-management/inner-items/user-roles/user-roles.component';
import {SystemUsersComponent} from '../user-management/inner-items/system-users/system-users.component';
import {TokenService} from '../../../../../../services/token.service';
import {Router, RouterOutlet} from "@angular/router";
import {AllSuccessStoryComponent} from './inner-items/all-success-story/all-success-story.component';
import {AllSucceessStoryRequestsComponent} from './inner-items/all-succeess-story-requests/all-succeess-story-requests.component';

@Component({
  selector: 'app-success-story-management',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    TabViewModule, CommonModule, RouterOutlet
  ],
  templateUrl: './success-story-management.component.html',
  styleUrl: './success-story-management.component.scss',
  standalone:true
})
export class SuccessStoryManagementComponent implements OnInit {

  activeTabIndex: number = 0;

  constructor(
    private tokenService:TokenService,
    private router:Router
  ) {
  }

  ngOnInit() {
    if( !this.tokenService.isAdmin()){
      this.router.navigate(['/security/process/verification']);
    }

    const currentUrl = this.router.url;
    if (currentUrl.includes('request-list')) {
      this.activeTabIndex = 1;
    } else {
      this.activeTabIndex = 0;
    }
  }

  handleTabChange(event: any) {
    // Navigate to the appropriate route based on the selected tab
    if (event.index === 0) {
      this.router.navigate(['/dashboard/process/admin/success-story-management/list']);
    } else if (event.index === 1) {
      this.router.navigate(['/dashboard/process/admin/success-story-management/request-list']);
    }
  }
}
