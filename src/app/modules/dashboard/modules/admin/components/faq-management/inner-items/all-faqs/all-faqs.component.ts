import {Component, OnInit, ViewChild} from '@angular/core';
import {AutoComplete} from 'primeng/autocomplete';
import {ButtonDirective} from 'primeng/button';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {Dialog} from 'primeng/dialog';
import {IconField} from 'primeng/iconfield';
import {NgClass, NgIf} from '@angular/common';
import {NgxIntlTelInputModule} from 'ngx-intl-tel-input';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {MessageService, PrimeTemplate} from 'primeng/api';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {TableModule} from 'primeng/table';
import {Tooltip} from 'primeng/tooltip';
import {TruncatePipe} from '../../../../../../../../pipe/truncate.pipe';
import {RouterLink} from '@angular/router';
import {FaqToolBarComponent} from '../faq-tool-bar/faq-tool-bar.component';
import {FAQService} from '../../../../../../../../services/FAQ/faq.service';
import {FaqStatusComponent} from '../faq-status/faq-status.component';
import {ViewFaqComponent} from '../view-faq/view-faq.component';
import {UpdateFaqComponent} from '../update-faq/update-faq.component';

@Component({
  selector: 'app-all-faqs',
  imports: [
    // AutoComplete,
    ButtonDirective,
    DeleteDialogContentComponent,
    Dialog,
    // IconField,
    NgIf,
    NgxIntlTelInputModule,
    NgxSkeletonLoaderComponent,
    PrimeTemplate,
    ReactiveFormsModule,
    TableModule,
    Tooltip,
    TruncatePipe,
    // NgClass,
    // RouterLink,
    FaqToolBarComponent,
    FaqStatusComponent,
    ViewFaqComponent,
    UpdateFaqComponent
  ],
  templateUrl: './all-faqs.component.html',
  styleUrl: './all-faqs.component.scss',
  standalone:true
})
export class AllFaqsComponent implements OnInit {

  @ViewChild(UpdateFaqComponent)
  updateFaqComponent!:UpdateFaqComponent;

  searchText: string = '';
  faqs: any[] = [];
  loading = false;
  visibleDeleteFaqDialogBox: boolean = false;
  visibleViewFaqDialogBox: boolean = false;
  visibleFaqUpdateDialog: boolean = false;
  selectedFaq: any;
  selectedAdminId = '';
  selectedCourseId = '';
  rows = 5;
  totalRecords:any;
  page = 0;
  size = 10;




  form: FormGroup = new FormGroup({
    text: new FormControl()
  });

  constructor(
    private messageService: MessageService,
    private fAQService:FAQService
  ) {



    // Subscribe to value changes of selectedCourse form control
    this.form.get('selectedCourse')?.valueChanges.subscribe((value) => {
      if (!value) {
        this.selectedCourseId = '';  // Reset the selectedCourseId when cleared
        // console.log('Course selection cleared');

        this.getAlldata();
      }
    });


  }

  ngOnInit() {
    this.getAlldata();

  }


  getAlldata() {
    this.loading = true;

    this.fAQService.getAllFAQs("",this.page, this.size)
      .subscribe({
        next: response => {
          this.loading = false;
          this.faqs = response?.data;
          // console.log('all faqs',response)
          // this.totalRecords = response?.data?.count;
        },
        error: error => {
          this.loading = false;
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }


  onPagination(event: any) {
    this.page = event.first / event.rows;
    this.size = event.rows;
    this.getAlldata();
  }

  reloadData() {
    this.visibleFaqUpdateDialog = false;
    this.faqs = [];
    this.getAlldata();
    this.searchText = "";
  }

  viewUser(q:any) {
    this.selectedFaq = q ;

    setTimeout(() => {
      this.visibleViewFaqDialogBox = true;
      // console.log('usery:', this.selectedUser);
    }, 100);

  }


  deleteRoleDialogOpen(intake: any) {
    // console.log('Deleting question:', intake?.faqId);
    this.visibleDeleteFaqDialogBox = true;
    this.selectedAdminId = intake?.faqId;
  }

  deleteFaq() {
    this.fAQService.deleteFAQ(this.selectedAdminId)
      .subscribe({
        next: response => {
          this.loading = false;
          // console.log('response', response.data)
          this.messageService.add({severity: 'success', summary: 'Success', detail: response?.message});
          this.visibleDeleteFaqDialogBox = false;
          this.reloadData();
        },
        error: error => {
          this.loading = false;
          console.log('error', error)
          this.messageService.add({severity: 'warn', summary: 'Warn', detail: error?.error?.message});
        }
      });
  }

  canselDelete() {
    this.visibleDeleteFaqDialogBox = false;
  }


  updateFaq(faq: any) {
    // console.log('update faq:', faq);
    this.selectedFaq = faq;
    setTimeout(() => {
      this.visibleFaqUpdateDialog = true;
      // console.log('usery:', this.selectedUser);
    }, 100);
  }

  toggleFaqUpdateDialog(){
    this.visibleFaqUpdateDialog = !this.visibleFaqUpdateDialog;
  }

  updatedIntake(){
    this.toggleFaqUpdateDialog();
    this.getAlldata();
  }

  onUpdatefAQDialogHide(){
this.updateFaqComponent.resetForm();
  }

}
