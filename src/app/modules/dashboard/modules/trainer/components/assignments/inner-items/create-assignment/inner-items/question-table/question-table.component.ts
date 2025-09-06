import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import {AssignmentQuestionService} from '../../../../../../../../../../services/assignment/assignment-question.service';
import {MessageService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
  DeleteDialogContentComponent
} from '../../../../../../../../../../components/delete-dialog-content/delete-dialog-content.component';
import {Dialog} from 'primeng/dialog';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {UpdateQuestionComponent} from '../../../update-question/update-question.component';
import {ValueModifiedService} from '../../../../../../../../../../services/assignment/value-modified.service';
import {QuestionAnswerComponent} from '../question-answer/question-answer.component';

@Component({
  selector: 'app-question-table',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DeleteDialogContentComponent, Dialog, NgxSkeletonLoaderComponent, UpdateQuestionComponent],
  templateUrl: './question-table.component.html',
  styleUrls: ['./question-table.component.scss'],
})
export class QuestionTableComponent implements OnInit {
  @Output() questionCountEmitter = new EventEmitter<number>();
  @ViewChild(UpdateQuestionComponent) updateQuestionComponent!: UpdateQuestionComponent;
  @ViewChild(QuestionAnswerComponent) questionAnswerComponent!: QuestionAnswerComponent;
  @Input() assignmentId = '';
  loading = false;
  questions: any;
  dataCount = 0;

  page = 0
  size = 5;
  rows = 5;

  visibleDeleteRoleDialogBox = false;
  visibleUpdateQuestionDialogBox = false;
  selectedQuestion:any;

  constructor(
    private assignmentQuestionService: AssignmentQuestionService,
    private messageService: MessageService,
    private valueModifiedService:ValueModifiedService
  ) {}

  ngOnInit() {
    this.getAllQuestions();
  }

  getAllQuestions() {
    if (this.assignmentId) {
      this.loading = true;
      this.assignmentQuestionService

        .getAllQuestionsByAssignmentId(this.assignmentId, this.page, this.size)
        .subscribe({
          next: (response) => {
            this.loading = false;
            // console.log('question list',response)
            this.questions = response?.data?.dataList;
            this.dataCount = response?.data?.count;
            this.questionCountEmitter.emit( this.dataCount)
            // this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
          },
          error: (error) => {
            this.loading = false;
            this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
          },
        });
    }
  }

  onPagination(event: any) {
    this.page = event.first / event.rows;
    this.size = event.rows;
    this.getAllQuestions();
  }


  viewQuestion(q: any) {
    // console.log('Viewing question:', q);
  }



  // public deleteAssignmentQuestion(questionId: string): Observable<any> {
  //   return this.http.delete(`${this.baseUrl}/${questionId}`);
  // }


  deleteQuestion(q: any){
    this.selectedQuestion = q;
    this.visibleDeleteRoleDialogBox = true;
  }

  delete() {
    // console.log('Deleting question:', this.electedQuestion);
    this.loading = true;
    this.assignmentQuestionService.deleteAssignmentQuestion(this.selectedQuestion.propertyId)
      .subscribe({
        next: (response) => {
          this.loading = false;
          // console.log(response)
          this.visibleDeleteRoleDialogBox = false;
          this.getAllQuestions();
          this.messageService.add({ severity: 'success', summary: 'Success', detail: response?.message });
        },
        error: (error) => {
          this.loading = false;
          this.messageService.add({ severity: 'warn', summary: 'Warn', detail: error?.error?.message });
        },
      });
  }

  canselDelete(){
    this.visibleDeleteRoleDialogBox = false;
  }


  updateQuestion(question:any){
    this.selectedQuestion = question;
    this.updateQuestionComponent.questionId = this.selectedQuestion.propertyId;
    this.updateQuestionComponent.getQuestionById();
    this.visibleUpdateQuestionDialogBox = true
  }

  closeUpdateDialogBox(){
    this.visibleUpdateQuestionDialogBox = false;
    // console.log('close dialog box')
  }


  onUpdateQuestionDialogHide(){
    this.selectedQuestion = null;
    this.updateQuestionComponent.isWithParagraph = false;
    this.updateQuestionComponent.isWithImage = false;
    this.updateQuestionComponent.isWithRecording = false;

    this.updateQuestionComponent.showImageInput = false;
    this.updateQuestionComponent.showVoiceInput = false;
    this.updateQuestionComponent.showQuestionParagraph = false;

    this.updateQuestionComponent.checkMideaModifications = false;
    this.updateQuestionComponent.removeSelectedAudio();

    this.valueModifiedService.setMediaValueModified(false);
    this.valueModifiedService.setValueModified(false);
      // this.questionAnswerComponent.resetEmitor();
    this.getAllQuestions();

  }

  getAll(){

    // console.log('calling get all')
    this.selectedQuestion = null;
    this.updateQuestionComponent.isWithParagraph = false;
    this.updateQuestionComponent.isWithImage = false;
    this.updateQuestionComponent.isWithRecording = false;

    this.updateQuestionComponent.showImageInput = false;
    this.updateQuestionComponent.showVoiceInput = false;
    this.updateQuestionComponent.showQuestionParagraph = false;

    this.updateQuestionComponent.checkMideaModifications = false;
    this.updateQuestionComponent.removeSelectedAudio();

    this.valueModifiedService.setMediaValueModified(false);
    this.valueModifiedService.setValueModified(false);
      // this.questionAnswerComponent.resetEmitor();


  }
}
