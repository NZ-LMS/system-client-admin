import {Component, EventEmitter, Output, signal, ViewChild} from '@angular/core';
import {Button} from 'primeng/button';
import {Dialog} from 'primeng/dialog';
import {CourseService} from '../../../../../../../../../../services/course-service/course.service';
import {CourseStageService} from '../../../../../../../../../../services/course-stage-service/course-stage.service';
import {StageTabsComponent} from '../all-stages/inner-items/stage-tabs/stage-tabs.component';

@Component({
  selector: 'app-course-delete-confirm-dialog',
  imports: [
    Dialog
  ],
  templateUrl: './course-delete-confirmation-dialog.component.html',
  standalone: true,
  styleUrl: './course-delete-confirmation-dialog.component.scss'
})
export class CourseDeleteConfirmationDialogComponent {
  visible: boolean = false;
  @Output() isYes = new EventEmitter();
  @Output() isClosed = new EventEmitter();

  isLoading = signal(false);

  selectedCourseId = signal('');
  isCourseORStage = signal('');

  constructor(private _courseService:CourseService,private _courseStagesService:CourseStageService) {
  }

  showDialog(id: string = '',name:string) {
    this.visible = true;
    this.selectedCourseId.set(id);
    this.isCourseORStage.set(name)
  }

  async hideDialog(state: boolean) {
    if (state) {
      this.isLoading.set(true)
      if (this.isCourseORStage() == "COURSE" && state) {
        await this._courseService.deleteCourse(this.selectedCourseId()).subscribe({
          next: res => {
            console.log(res)
            this.isClosed.emit(true)
            this.visible = false
            this.isLoading.set(false)
          },
          error: err => {
            console.log(err)
            this.visible = false
            this.isLoading.set(false)
          }
        })
      } else if (this.isCourseORStage() == "STAGE") {
        this.isLoading.set(true)
        this._courseStagesService.deleteStage(this.selectedCourseId()).subscribe({
          next:res=>{
            console.log(res)
            this.visible = false
            this.isLoading.set(false)
            this.isYes.emit(true)
          },
          error:err=>{
            console.log(err)
            this.visible = false
            this.isLoading.set(false)
          }
        })
      }
    }else {
      this.visible = false
    }

  }

  async onHideMethod() {

  }
}
