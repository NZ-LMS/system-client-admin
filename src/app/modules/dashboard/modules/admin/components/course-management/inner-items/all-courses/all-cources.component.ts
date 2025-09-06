import {Component, OnInit, signal, ViewChild} from '@angular/core';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {NgIf} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonDirective} from 'primeng/button';
import {
  UserRoleToolBarComponent
} from '../../../user-management/inner-items/user-roles/inner-items/user-role-tool-bar/user-role-tool-bar.component';
import {InputText} from 'primeng/inputtext';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CourseToolBarComponent} from './inner-items/course-tool-bar/course-tool-bar.component';
import {
  CourseDeleteConfirmationDialogComponent
} from './inner-items/course-delete-confirmation-dialog/course-delete-confirmation-dialog.component';
import {Tooltip} from 'primeng/tooltip';
import {Dialog} from 'primeng/dialog';
import {NewCourseComponent} from './inner-items/new-course/new-course.component';
import {AllStagesComponent} from './inner-items/all-stages/all-stages.component';
import {CourseUpdateComponent} from './inner-items/course-update/course-update.component';
import {CoursePreviewComponent} from './inner-items/course-preview/course-preview.component';
import {CourseService} from '../../../../../../../../services/course-service/course.service';
import {debounceTime} from 'rxjs';

interface TableStructure {
  courseNo: number;
  courseName: string;
  duration: number;
  price: number;
}

@Component({
  selector: 'app-all-courses',
  imports: [
    NgxSkeletonLoaderComponent,
    NgIf,
    TableModule,
    ButtonDirective,
    // UserRoleToolBarComponent,
    InputText,
    FormsModule,
    CourseToolBarComponent,
    CourseDeleteConfirmationDialogComponent,
    Tooltip,
    Dialog,
    // NewCourseComponent,
    AllStagesComponent,
    CourseUpdateComponent,
    CoursePreviewComponent,
    ReactiveFormsModule
  ],
  templateUrl: './all-cources.component.html',
  standalone: true,
  styleUrl: './all-cources.component.scss'
})
export class AllCourcesComponent implements OnInit {

  @ViewChild(CourseDeleteConfirmationDialogComponent) dialog!: CourseDeleteConfirmationDialogComponent;
  @ViewChild(CourseUpdateComponent) dialogUpdate!: CourseUpdateComponent;
  @ViewChild(AllStagesComponent) dialogStages!: AllStagesComponent;

  allCourses: TableStructure[] = [];

  loading = false;
  visibleStages: boolean = false
  visibleUpdate: boolean = false;
  visiblePreview: boolean = false;
  isLoading = signal(false)
  selectedCourseId = signal('')
  selectedCoursePreview = signal<any>([])
  selectedCourseIdStages = signal('')
  searchText = signal('')

  searchForm = new FormGroup({
    searchText:new FormControl('',[])
  })

  constructor(private _courseService: CourseService) {
  }

  async ngOnInit() {
    this.isLoading.set(true)
    await this.loadTableData();
    this.searchForm.valueChanges
      .pipe(debounceTime(700))
      .subscribe(async data => {
        this.searchText.set(<string>data.searchText);
        await this.loadTableData()
      });
  }

  loadTableData() {
    this.allCourses = [];
    this._courseService.getAll(this.searchText()).subscribe({
      next: res => {
        res.data.forEach((item: any) => {
          let course: TableStructure = {
            courseNo: item.propertyId,
            courseName: item.name,
            duration: item.duration,
            price: item.price
          }
          this.allCourses.push(course)
        })

        this.isLoading.set(false)
      },
      error: err => {
        console.log(err)
      }
    })
  }

  reloadData() {
    // reload table data


  }

  viewQuestion(q: TableStructure) {
    this.visiblePreview = true;
    this.selectedCoursePreview.set(q);
  }


  editQuestion(q: string) {
    this.visibleUpdate = true;
    this.selectedCourseId.set(q);
  }

  deleteQuestion(id: string) {
    this.dialog.showDialog(id, "COURSE")
  }

  openDialog(courseNo: string) {
    this.visibleStages = true
    this.selectedCourseIdStages.set(courseNo)
  }

  OnHide() {
    this.selectedCourseIdStages.set('')
    this.dialogStages.OnHide();
  }

  OnHideUpdate() {
    this.dialogUpdate.formDetails.reset()
    this.dialogUpdate.formDetails.clearValidators()
    this.selectedCourseId.set('')
  }

  OnHidePreview() {
    this.selectedCoursePreview.set('')
  }

  isClosedCreateDialog(event: any) {
    if (event == true) {
      this.loadTableData();
    }
  }

  isClosedMethod(event: any) {
    if (event == true) {
      this.loadTableData()
    }
  }

  isClosedUpdateDialog(event: any) {
    if (event == true){
      this.visibleUpdate = false
      this.loadTableData()
    }
  }

  isClosedAllStagesMethod(event: any) {

  }
}

