import {Component, Input, OnChanges, signal, SimpleChanges} from '@angular/core';
import {CourseService} from '../../../../../../../../../../services/course-service/course.service';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {Divider} from 'primeng/divider';
import {PrimeTemplate} from 'primeng/api';
import {TableModule} from 'primeng/table';
@Component({
  selector: 'app-course-preview',
  imports: [
    NgIf,
    NgxSkeletonLoaderComponent,
    NgClass,
    // Divider,
    // PrimeTemplate,
    TableModule,
    // NgForOf
  ],
  templateUrl: './course-preview.component.html',
  standalone: true,
  styleUrl: './course-preview.component.scss'
})
export class CoursePreviewComponent implements OnChanges{

  @Input() course!:any;
  isLoading = signal(true)
  isImageAvailable = signal(true);
  defaultImageUrl = '/images/dashboard/my-cources/default_img.jpg'

  allData:any = []
  constructor(private _courseService:CourseService) {
  }
  ngOnChanges(): void {
    this.allData = []
    this.isLoading.set(true)
    if (this.course){
      this.loadData();
    }
  }

  loadData(){
    this._courseService.getById(this.course.courseNo).subscribe({
      next:res=>{
        // console.log(res.data)
        this.allData = res.data;
        if (res.data.courseThumbnail){
          this.isImageAvailable.set(true)
        }else {
          this.isImageAvailable.set(false)
        }
        this.isLoading.set(false)
      },
      error:err=>{
        console.log(err)
        this.isLoading.set(false)
      }
    })
  }

  imageErrorMethod() {
    this.isImageAvailable.set(false)
  }
}
