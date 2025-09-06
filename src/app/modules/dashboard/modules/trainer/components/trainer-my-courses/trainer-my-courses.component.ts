import {Component, OnInit, signal} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {MyCourseCardComponent} from './inner-items/my-course-card/my-course-card.component';
import {BreakCrumbForLmsComponent} from '../../../../../../components/breakcrumb-for-lms/breakcrumb-for-lms.component';
import {IntakeService} from '../../../../../../services/intake/intake.service';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {CourseService} from '../../../../../../services/course-service/course.service';
import {Divider} from 'primeng/divider';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Paginator, PaginatorState} from 'primeng/paginator';
import {TokenService} from '../../../../../../services/token.service';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {InstructorService} from '../../../../../../services/trainer/instructor.service';
import {Router} from '@angular/router';
enum CourseLevel {
  VERY_BEGINNER = 'VERY_BEGINNER',
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  BUSINESS = 'BUSINESS',
  ADVANCE_NATIVE = 'ADVANCE_NATIVE'
}
interface Type {
  intakeName: string,
  price: string,
  thumbnailUrl: string,
  title:string,
  courseId:string,
  intakeId:string
}

@Component({
  selector: 'app-trainer-my-courses',
  imports: [
    MyCourseCardComponent,
    NgForOf,
    BreakCrumbForLmsComponent,
    AutoComplete,
    Divider,
    NgIf,
    ReactiveFormsModule,
    Paginator,
    NgxSkeletonLoaderComponent
  ],
  templateUrl: './trainer-my-courses.component.html',
  styleUrl: './trainer-my-courses.component.scss',
  standalone: true
})
export class TrainerMyCoursesComponent implements OnInit {
  data: Type[] = []
  page = signal(0);
  rows = signal(6);
  first = signal(0);
  isLoading = signal(false);
  totalRecords = signal(0)
  selectedCourse = signal('')
  instructorId = signal('')
  items: any[] = []
  form = new FormGroup({
    searchText: new FormControl('', [])
  })

  constructor(
    private intakeService: IntakeService,
    private _courseService: CourseService,
    private tokenService: TokenService,
    private _instructorService: InstructorService,
    private _router:Router
  ) {
  }

  ngOnInit() {
    this.isLoading.set(true)
    this.selectedCourse.set('')
    this.loadCourseData()
    this.form.valueChanges.subscribe((data: any) => {
      // console.log(data)
      this.selectedCourse.set('')
      if (data?.searchText === '') {
        this.loadCourseData()
      }
    })
  }

  search(event: AutoCompleteCompleteEvent) {
    this.items = []
    this._courseService.getAll(event.query).subscribe({
      next: res => {
        // console.log(res.data)
        res.data.forEach((item: any) => {
          this.items = [...this.items, {name: item.name, id: item.propertyId}]
        })
      },
      error: err => {
        console.log(err)
      }
    })
  }

  onPageChange(event: PaginatorState) {
    this.first.set(event.first ?? 0);
    this.rows.set(event.rows ?? 3);
    this.page.set(Math.floor((event.first ?? 0) / (event.rows ?? 3)));
    this.loadCourseData();
  }

  loadCourseData() {
    this.data = []
    const userData = this.tokenService.getUserData();
    if (!userData){
      this._router.navigate(['/security/process/login'])
    }
    if (userData) {
      userData?.roles.forEach((item: any) => {
        // console.log(item)
        if (item.role == "TRAINER") {
          this._instructorService.getInstructorByUserId(userData?.userId).subscribe({
            next:res=>{
              // console.log(res)
              this.instructorId.set(res?.data?.propertyId)
              this.loadIntakes()
            },
            error:err=>{
              this.isLoading.set(false)
              console.log(err)
            }
          })
          return
        } else if (item.role == "ADMIN") {
          this.instructorId.set('')
          this.loadIntakes()
          return;
        }
      })
    }
  }

  loadIntakes(){
    this.intakeService.getAllIntakes(this.selectedCourse(), this.instructorId(), this.page(), this.rows()).subscribe({
      next: resT => {
        // console.log(resT)
        this.totalRecords.set(resT?.data?.count)
        resT?.data?.dataList.forEach((item: any) => {
            this._courseService.getById(item?.courseId).subscribe({
              next: res => {
                // console.log(res)
                  this.data = [...this.data, {
                    intakeName: item?.name,
                    price: this.transform(item?.price),
                    thumbnailUrl: res?.data?.courseThumbnail,
                    title:this.getCourseLevelValue(res?.data?.courseLevel),
                    courseId:item?.courseId,
                    intakeId:item?.propertyId
                  }]
                this.isLoading.set(false)
              },
              error: err => {
                this.isLoading.set(false)
                console.log(err)
              }
            })
          })
        this.isLoading.set(false)
      },
      error: err => {
        this.isLoading.set(false)
        console.log(err)
      }
    })
  }

  getCourseLevelValue(level: CourseLevel): string {
    switch
      (level) {
      case
      CourseLevel.VERY_BEGINNER:
        return 'N5';
      case CourseLevel.BEGINNER:
        return 'N4';
      case
      CourseLevel. INTERMEDIATE:
        return 'N3';
      case CourseLevel. BUSINESS:
        return 'N2';
      case CourseLevel.ADVANCE_NATIVE:
        return 'N1';
      default:
        return '';
    }
  }
  transform(value: number | string): string {
    if (value === null || value === undefined) {
      return '';
    }

    // Convert to number if it's a string
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;

    // Check if it's a valid number
    if (isNaN(numericValue)) {
      return '';
    }

    // Format with thousand separators
    return numericValue.toLocaleString('en-US');
  }

  onCourseSelect(event: any) {
    this.selectedCourse.set(event?.value?.id);
    // console.log('Selected course:', this.selectedCourse());
    this.loadCourseData();
  }
}
