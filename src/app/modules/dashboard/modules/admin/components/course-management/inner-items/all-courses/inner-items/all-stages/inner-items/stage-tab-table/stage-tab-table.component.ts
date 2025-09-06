import {Component, EventEmitter, Input, OnChanges, Output, signal, SimpleChanges, ViewChild} from '@angular/core';
import {TableModule} from 'primeng/table';
import {TooltipModule} from 'primeng/tooltip';
import {ButtonModule} from 'primeng/button';
import {
  CourseStageService
} from '../../../../../../../../../../../../services/course-stage-service/course-stage.service';
import {NgIf} from '@angular/common';
import {NgxSkeletonLoaderModule} from 'ngx-skeleton-loader';
import {Paginator, PaginatorModule, PaginatorState} from 'primeng/paginator';
import {Dialog} from 'primeng/dialog';
import {UpdateStageComponent} from '../update-stage/update-stage.component';
import {AllLessonsComponent} from '../all-lessons/all-lessons.component';

@Component({
  selector: 'app-stage-tab-table',
  imports: [
    TableModule,
    TooltipModule,
    ButtonModule,
    NgIf,
    NgxSkeletonLoaderModule,
    PaginatorModule,
    Dialog,
    UpdateStageComponent,
    AllLessonsComponent,
  ],
  templateUrl: './stage-tab-table.component.html',
  standalone: true,
  styleUrl: './stage-tab-table.component.scss'
})
export class StageTabTableComponent implements OnChanges {
  @Input() tableData!: any;
  tableDataSignal = signal({})
  @Output() isDeleteOrUpdate = new EventEmitter();
  @Output() isRefreshTableFromUpdateForm = new EventEmitter()
  @ViewChild(UpdateStageComponent) dialogUpdate!: UpdateStageComponent;

  page = signal(0);
  rows = signal(3);
  first = signal(0);
  isLoading = signal(false);
  tableAllData = signal<any[]>([]);
  totalRecords = signal(0);
  visibleUpdateStage: boolean = false
  selectedStageData = signal({})
  visibleAllLessons: boolean = false
  allLessonsHeaderName = signal('')

  constructor(private _courseStagesService: CourseStageService) {
  }

  async ngOnChanges(changes: SimpleChanges) {
    this.tableDataSignal.set({})
    if (changes['tableData'] && this.tableData) {
      this.isLoading.set(true);
      this.resetPagination();
      await this.loadData();
    }
  }

  resetPagination() {
    this.page.set(0);
    this.first.set(0);
  }

  onPageChange(event: PaginatorState) {
    this.first.set(event.first ?? 0);
    this.rows.set(event.rows ?? 3);
    this.page.set(Math.floor((event.first ?? 0) / (event.rows ?? 3)));
    this.loadData();
  }

  loadData() {
    if (!this.tableData || !this.tableData.courseId || !this.tableData.typeId) {
      this.isLoading.set(false);
      return;
    }

    this.isLoading.set(true);
    this._courseStagesService.getAll(
      this.tableData.courseId,
      this.tableData.typeId,
      this.page(),
      this.rows()
    ).subscribe({
      next: async res => {
        if (res && res.data) {
          this.tableAllData.set(res.data.dataList || []);
          this.totalRecords.set(res.data.count || 0);
        } else {
          this.tableAllData.set([]);
          this.totalRecords.set(0);
        }
        this.isLoading.set(false);
      },
      error: err => {
        this.tableAllData.set([]);
        this.totalRecords.set(0);
        this.isLoading.set(false);
      }
    });
  }

  async editStage(stage: any) {
    this.visibleUpdateStage = true
    await this.selectedStageData.set({stage: stage, courseType: this.tableData.data, courseId: this.tableData.courseId})
    // this.isDeleteOrUpdate.emit({type: 'update', data: stage})
  }

  deleteStage(stage: any) {
    this.isDeleteOrUpdate.emit({type: 'delete', data: stage})
  }

  UpdateStageOnHide() {
    this.selectedStageData.set([])
    this.dialogUpdate.onHide()
  }

  isClosedMethod(event: any) {
    if (event == true) {
      this.visibleUpdateStage = false
      this.isRefreshTableFromUpdateForm.emit(event)
    }
  }

  async manageLessons(stage: any) {
    await this.tableDataSignal.set({tableData:this.tableData,stageData:stage})
    await this.allLessonsHeaderName.set(stage.title)
    this.visibleAllLessons = true
  }

  AllLessonsOnHide() {
    this.tableDataSignal.set({})
  }
}
