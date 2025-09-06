import {Component, computed, OnInit, signal} from '@angular/core';
import {
  AssignmentsSingleAccordionComponent
} from '../assignments-single-accordion/assignments-single-accordion.component';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {Section, SectionType, StateTypes} from '../assignments.model';
import {ActivatedRoute} from '@angular/router';
import {CourseStageService} from '../../../../../../../../services/course-stage-service/course-stage.service';
import {NgxSkeletonLoaderComponent} from "ngx-skeleton-loader";

@Component({
  selector: 'app-assignments-tabs',
    imports: [
        AssignmentsSingleAccordionComponent,
        NgClass,
        NgForOf,
        NgIf,
        NgxSkeletonLoaderComponent
    ],
  templateUrl: './assignments-tabs.component.html',
  styleUrl: './assignments-tabs.component.scss',
  standalone:true
})
export class AssignmentsTabsComponent implements OnInit{
  activeTabIndex = signal(0)
  courseId = signal('')
  intakeId = signal('')
  isLoading = signal(false)
  allStages = signal([])

  tabs:any[] = []

  constructor(
    private route:ActivatedRoute,
    private courseStageService:CourseStageService
  ) {
    this.isLoading.set(true)
    this.route.queryParams.subscribe(data=>{
      this.courseId.set(atob(data['courseId']))
      this.intakeId.set(atob(data['intakeId']))
    })
  }

  ngOnInit() {
    this.loadData()
  }


  private loadData() {
    this.courseStageService.getAllStagesAndDataAuthenticated(this.courseId()).subscribe({
      next:res=>{
        // console.log(res)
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
    this.activeTabIndex.set(index)
  }
}
