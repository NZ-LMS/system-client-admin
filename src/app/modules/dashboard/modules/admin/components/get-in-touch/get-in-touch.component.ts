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
import {SeenMailsComponent} from './inner-items/seen-mails/seen-mails.component';
import {UnseenMailsComponent} from './inner-items/unseen-mails/unseen-mails.component';

@Component({
  selector: 'app-get-in-touch',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    TabViewModule, CommonModule, RouterOutlet
  ],
  templateUrl: './get-in-touch.component.html',
  styleUrl: './get-in-touch.component.scss',
  standalone:true
})
export class GetInTouchComponent implements OnInit {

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

    // Set the activeTabIndex based on the current URL
    const currentUrl = this.router.url;
    if (currentUrl.includes('unseen-mails')) {
      this.activeTabIndex = 1;
    } else {
      this.activeTabIndex = 0;
    }
  }



  handleTabChange(event: any) {
    // Navigate to the appropriate route based on the selected tab
    if (event.index === 0) {
      this.router.navigate(['/dashboard/process/admin/mail-management/seen-mails']);
    } else if (event.index === 1) {
      this.router.navigate(['/dashboard/process/admin/mail-management/unseen-mails']);
    }
  }
}
