import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../admin-header/admin-header.component';
import {BreakCrumbForLmsComponent} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {NgComponentOutlet, NgForOf} from '@angular/common';
import {TabPanel, TabView} from 'primeng/tabview';
import {AllTrainersComponent} from './inner-items/all-trainers/all-trainers.component';
import {Router} from "@angular/router";
import {TokenService} from '../../../../../../services/token.service';

@Component({
  selector: 'app-trainer-management',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    NgComponentOutlet,
    NgForOf,
    TabPanel,
    TabView
  ],
  templateUrl: './trainer-management.component.html',
  styleUrl: './trainer-management.component.scss',
  standalone: true
})
export class TrainerManagementComponent implements OnInit {
  tabs: { title: string, component: Type<any> }[] = [];

  constructor(
    private tokenService:TokenService,
    private router:Router
  ) {}

  ngOnInit() {
    if( !this.tokenService.isAdmin()){
      this.router.navigate(['/security/process/verification']);
    }

    this.tabs = [
      {title: 'All Trainers', component: AllTrainersComponent}
    ];
  }
}
