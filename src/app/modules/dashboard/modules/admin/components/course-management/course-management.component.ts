import {Component, OnInit, Type} from '@angular/core';
import {AdminHeaderComponent} from '../admin-header/admin-header.component';
import {BreakCrumbForLmsComponent} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {NgComponentOutlet, NgForOf} from '@angular/common';
import {TabPanel, TabView} from 'primeng/tabview';
import {AllCourcesComponent} from './inner-items/all-courses/all-cources.component';


@Component({
  selector: 'app-course-management',
  imports: [
    AdminHeaderComponent,
    BreakCrumbForLmsComponent,
    NgForOf,
    TabView,
    TabPanel,
    NgComponentOutlet,
  ],
  templateUrl: './course-management.component.html',
  styleUrl: './course-management.component.scss',
  standalone:true
})
export class CourseManagementComponent implements OnInit {
  tabs: { title: string, component: Type<any> }[] = [];

  ngOnInit() {
    this.tabs = [
      {title: 'All Courses', component: AllCourcesComponent},
    ];
  }

}
