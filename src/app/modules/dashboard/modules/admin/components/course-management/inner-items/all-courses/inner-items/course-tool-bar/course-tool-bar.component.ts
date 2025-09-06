import {Component, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {CourseViewLogComponent} from '../course-view-log/course-view-log.component';
import {NewCourseComponent} from '../new-course/new-course.component';

@Component({
  selector: 'app-course-tool-bar',
  imports: [
    Dialog,
    NewCourseComponent,
    // CourseViewLogComponent
  ],
  templateUrl: './course-tool-bar.component.html',
  standalone: true,
  styleUrl: './course-tool-bar.component.scss'
})
export class CourseToolBarComponent implements OnInit{
  @Output() reloadTable = new EventEmitter<void>();
  @ViewChild(NewCourseComponent) dialogCreate!: NewCourseComponent;
  @Output() isClose = new EventEmitter();

  visibleCourseDialog: boolean = false;
  visibleCourseLogDialog: boolean = false;

  ngOnInit() {

  }

  showNewCourseDialog() {
    this.visibleCourseDialog = true;
    this.isClose.emit(true)
  }

  showNewCourseRefreshDialog() {
    this.isClose.emit(true)
  }

  showNewCourseLogDialog() {
    this.visibleCourseLogDialog = true;
  }

  submitNewRole() {
    this.reloadTable.emit();
  }

  OnHide() {
    this.dialogCreate.OnHideMethod();
    this.dialogCreate.resetForm();
  }

  isClossedMethod(event: any) {
    if (event == true){
      this.visibleCourseDialog = false
      this.isClose.emit(true)
    }
  }
}
