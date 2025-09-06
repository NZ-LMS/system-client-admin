import {Component, OnInit, signal} from '@angular/core';
import {Accordion, AccordionContent, AccordionHeader, AccordionPanel} from 'primeng/accordion';
import {RecordingTabsComponent} from '../recording-tabs/recording-tabs.component';
import {BreakCrumbForLmsComponent} from '../../../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-recording-home',
  imports: [
    // Accordion,
    // AccordionContent,
    // AccordionHeader,
    // AccordionPanel,
    RecordingTabsComponent,
    BreakCrumbForLmsComponent,
    RouterLink
  ],
  templateUrl: './recording-home.component.html',
  styleUrl: './recording-home.component.scss',
  standalone:true
})
export class RecordingHomeComponent implements OnInit {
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
