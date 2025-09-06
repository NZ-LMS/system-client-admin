import {Component, OnInit, signal} from '@angular/core';
import {AssignmentsTabsComponent} from '../assignments-tabs/assignments-tabs.component';
import {
  BreakCrumbForLmsComponent
} from "../../../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component";
import {ActivatedRoute, RouterLink} from "@angular/router";

@Component({
  selector: 'app-assignments-home',
  imports: [
    AssignmentsTabsComponent,
    BreakCrumbForLmsComponent,
    RouterLink
  ],
  templateUrl: './assignments-home.component.html',
  styleUrl: './assignments-home.component.scss',
  standalone: true
})
export class AssignmentsHomeComponent implements OnInit {
  courseTitle = signal('')

  constructor(
    private route:ActivatedRoute
  ) {
  }

  ngOnInit() {
    this.route.queryParams.subscribe(data=>{
      this.courseTitle.set(atob(data['courseName']));
    })
  }
}
