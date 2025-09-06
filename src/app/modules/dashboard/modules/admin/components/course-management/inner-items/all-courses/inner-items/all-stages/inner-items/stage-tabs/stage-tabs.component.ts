import {
  Component,
  computed,
  effect, EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  signal,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {
  AssignmentsSingleAccordionComponent
} from '../../../../../../../../../trainer/components/assignments/inner-items/assignments-single-accordion/assignments-single-accordion.component';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {StageTabTableComponent} from '../stage-tab-table/stage-tab-table.component';
import {Section} from '../../../../../../../../../trainer/components/assignments/inner-items/assignments.model';
import {
  CourseStageService
} from '../../../../../../../../../../../../services/course-stage-service/course-stage.service';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';

enum ContentType {
  GRAMMAR = "GRAMMAR",
  VOCABULARY = "VOCABULARY",
  KANJI = "KANJI",
  READING = "READING",
  LISTENING = "LISTENING"
}

interface Tabs {
  label: string,
  id: string
}

interface CourseContentType {
  courseContentType: string;
  propertyId: string;
}

@Component({
  selector: 'app-stage-tabs',
  imports: [
    // AssignmentsSingleAccordionComponent,
    NgForOf,
    NgClass,
    StageTabTableComponent,
    NgxSkeletonLoaderComponent,
    NgIf
  ],
  templateUrl: './stage-tabs.component.html',
  standalone: true,
  styleUrl: './stage-tabs.component.scss'
})
export class StageTabsComponent implements OnChanges {
  @Input() courseId!: string;
  activeTabIndex = signal(0)
  selectedCourseTypeId = signal('')
  selectedCourseTypeData = signal({})
  page = signal(0)
  size = signal(0)
  isLoading = signal(false)
  courseTypes = signal<CourseContentType[]>([])
  updatedCourseTypes = signal<CourseContentType[]>([])
  isRefreshTabsTable = signal(false)
  @ViewChild(StageTabTableComponent) dialogTable!: StageTabTableComponent;
  @Output() isDeleteOrUpdate = new EventEmitter()

  constructor(private _courseStagesService: CourseStageService) {
    effect(() => {
      this.courseTypes.set([])
      // this.activeTabIndex.set(0)
      this.selectedCourseTypeId.set('')
      this.updatedCourseTypes.set([])
      this.selectedCourseTypeData.set({})
      this.isLoading.set(true)
      const value = this.isRefreshTabsTable();
      if (value) {
        this.loadTypes(this.activeTabIndex()).then(() => {
          this.dialogTable.loadData()
        })
      }
      this.isRefreshTabsTable.set(false)
    });
  }

  ngOnChanges() {
    this.courseTypes.set([])
    this.activeTabIndex.set(0)
    this.selectedCourseTypeId.set('')
    this.updatedCourseTypes.set([])
    this.isLoading.set(true)
    if (this.courseId) {
      this.loadTypes();
    }
  }

  async loadTypes(index:number = 0) {
    await this._courseStagesService.getAllTypes().subscribe({
      next: async res => {
        this.selectedCourseTypeId.set(res.data[index].propertyId)
        this.selectedCourseTypeData.set(res.data[index])
        await res.data.forEach((item: any) => {
          this.courseTypes.set([...this.courseTypes(), {
            courseContentType: item.courseContentType,
            propertyId: item.propertyId
          }])
        })
        this.isLoading.set(false)
        await this.updatedCourseTypes.set(this.transformCourseContentType(this.courseTypes()))
      },
      error: err => {
        this.isLoading.set(false)
        console.log(err)
      }
    })
  }

  setActiveTab(index: number, data: CourseContentType): void {
    this.activeTabIndex.set(index)
    this.selectedCourseTypeId.set(data.propertyId)
    this.selectedCourseTypeData.set(data)
  }

  transformCourseContentType(data: CourseContentType[]): CourseContentType[] {
    return data.map(item => {
      if (item.courseContentType) {
        const value = item.courseContentType.toLowerCase();
        item.courseContentType = value.charAt(0).toUpperCase() + value.slice(1);
      }
      return {...item};
    });
  }

  isDeleteOrUpdateMethod(event: any) {
    this.isDeleteOrUpdate.emit(event)
  }

  isRefreshFromUpdateStageMethod(event: boolean) {
    this.isRefreshTabsTable.set(event)
  }
}
