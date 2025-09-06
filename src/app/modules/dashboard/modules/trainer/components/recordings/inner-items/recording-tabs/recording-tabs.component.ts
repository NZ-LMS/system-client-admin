import {Component, effect, OnInit, signal} from '@angular/core';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {RecordingTabsSinglePeaceComponent} from '../recording-tabs-single-peace/recording-tabs-single-peace.component';
import {CourseStageService} from '../../../../../../../../services/course-stage-service/course-stage.service';
import {CourseService} from '../../../../../../../../services/course-service/course.service';
import {ActivatedRoute} from '@angular/router';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {UppercaseToTitleCasePipe} from '../../../../../../../../pipe/title-pipe/title.pipe';

interface LessonRec {
  id: string,
  lessons: string,
  duration: string,
  lecture: string,
}

interface Stages {
  id: string,
  title: string,
  expanded: boolean
  lessons: LessonRec[]
}

interface Section {
  title: string,
  stages: Stages[]
}

@Component({
  selector: 'app-recording-tabs',
  imports: [
    NgForOf,
    NgClass,
    RecordingTabsSinglePeaceComponent,
    NgIf,
    NgxSkeletonLoaderComponent,
    UppercaseToTitleCasePipe
  ],
  templateUrl: './recording-tabs.component.html',
  styleUrl: './recording-tabs.component.scss',
  standalone: true
})
export class RecordingTabsComponent implements OnInit {
  activeTabIndex = signal(0)
  isLoading = signal(false)
  courseId = signal('')
  intakeId = signal('')
  tabs:any[] = [];
  allStages = signal([])

  constructor(
    private courseStageService: CourseStageService,
    private route: ActivatedRoute
  ) {
    this.isLoading.set(true)
    this.route.queryParams.subscribe(data => {
      this.courseId.set(atob(data['courseId']))
      this.intakeId.set(atob(data['intakeId']))
    })
  }

  ngOnInit() {
    this.loadData()
  }


  private loadData() {
    this.courseStageService.getAllStagesAndData(this.courseId()).subscribe({
      next:res=>{
        console.log(res)
        res?.data.forEach((item:any)=>{
          this.tabs = [...this.tabs,{
            label:item?.contentType,
            id:item?.contentType
          }]
        })
        this.allStages.set(res?.data)
        this.isLoading.set(false)
      },
      error:err=>{
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }

  get selectedSection() {
    switch (this.activeTabIndex()) {
      case 0:
        return this.allStages()[0]
      case 1:
        return this.allStages()[1]
      case 2:
        return this.allStages()[2]
      case 3:
        return this.allStages()[3]
      case 4:
        return this.allStages()[4]
      default:
        return null;
    }
  }

  setActiveTab(index: number): void {
    this.activeTabIndex.set(index);
  }
}
