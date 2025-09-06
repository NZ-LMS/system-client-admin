import {Component, EventEmitter, Input, OnChanges, Output, signal, SimpleChanges} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {
  CourseStageLessonsService
} from '../../../../../../../../../../../../../../services/course-stage-lessons-service/course-stage-lessons.service';

@Component({
  selector: 'app-delete-lesson',
  imports: [
    Dialog
  ],
  templateUrl: './delete-lesson.component.html',
  standalone: true,
  styleUrl: './delete-lesson.component.scss'
})
export class DeleteLessonComponent implements OnChanges{
  visible: boolean = false
  isLoading = signal(false)
  @Input() lessonData!:any
  @Output() refreshState = new EventEmitter()

  constructor(private _stageLessonsService: CourseStageLessonsService) {
  }

  ngOnChanges() {
    if (this.lessonData){
      // console.log(this.lessonData)
    }
  }

  onHideMethod() {
    this.visible = false
  }

  hideDialog(status: boolean) {
    if (status) {
      this.isLoading.set(true)
      this._stageLessonsService.deleteLesson(this.lessonData.lessonId).subscribe({
        next:res=>{
          console.log(res)
          this.isLoading.set(false)
          this.refreshState.emit(true)
          this.onHideMethod()
        },
        error:err=>{
          this.isLoading.set(false)
          console.log(err)
        }
      })
    }else if(!status){
      this.onHideMethod()
    }
  }
}
