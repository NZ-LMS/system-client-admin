import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../../admin-header/admin-header.component';
import {BreakCrumbForLmsComponent} from '../../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {NgComponentOutlet, NgForOf} from '@angular/common';
import {TabPanel, TabView} from 'primeng/tabview';
import {AllIntakesComponent} from '../inner-items/all-intakes/all-intakes.component';
import {Router} from "@angular/router";
import {TokenService} from '../../../../../../../services/token.service';


@Component({
  selector: 'app-intake-context',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    NgComponentOutlet,
    NgForOf,
    TabPanel,
    TabView
  ],
  templateUrl: './intake-context.component.html',
  styleUrl: './intake-context.component.scss',
  standalone:true
})
export class IntakeContextComponent implements OnInit {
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
      {title: 'All Intakes', component: AllIntakesComponent}
    ];
  }
}
