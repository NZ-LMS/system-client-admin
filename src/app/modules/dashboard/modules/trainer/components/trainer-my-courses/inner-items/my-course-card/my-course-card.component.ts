import {Component, Input, OnChanges, signal, SimpleChanges} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-my-course-card',
  imports: [
    Dialog, ButtonModule, InputTextModule, AvatarModule
  ],
  templateUrl: './my-course-card.component.html',
  styleUrl: './my-course-card.component.scss',
  standalone:true
})
export class MyCourseCardComponent implements OnChanges{
  @Input() data!: any;

  visible: boolean = false;

  dialogTitle:string = '';

  imageUrl = signal('')

  constructor(
    private router:Router
  ) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']){
      this.imageUrl.set(this.data?.thumbnailUrl)
    }
  }

  showDialog(title:string) {
    this.visible = true;
    this.dialogTitle = title ;
  }

  imageError() {
    this.imageUrl.set('/images/dashboard/my-cources/default_course.jpg')
  }

  navigateToRecordings() {
    // Navigate with query params
    this.router.navigate(['/dashboard/process/trainer/recordings/context'], {
      queryParams: {
        courseId: btoa(this.data?.courseId),
        intakeId: btoa(this.data?.intakeId),
        courseName:btoa(this.dialogTitle)
      }
    });
  }

  navigateToAssignments() {
    this.router.navigate(['/dashboard/process/trainer/assignments/context'], {
      queryParams: {
        courseId: btoa(this.data?.courseId),
        intakeId: btoa(this.data?.intakeId),
        courseName:btoa(this.dialogTitle)
      }
    });
  }
}
