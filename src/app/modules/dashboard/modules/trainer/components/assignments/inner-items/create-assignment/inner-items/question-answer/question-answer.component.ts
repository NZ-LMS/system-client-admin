import {AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { Tooltip } from 'primeng/tooltip';
import { Textarea } from 'primeng/textarea';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { Divider } from 'primeng/divider';
import { MessageService } from 'primeng/api';
import { RequestAssignmentSubQuestionDTO } from '../../../../../../../../../../dto/request-assignment-sub-question-dto';
import { RequestAssignmentAnswersDTO } from '../../../../../../../../../../dto/request-assignment-answers-dto';


@Component({
  selector: 'app-question-answer',
  standalone: true,
  imports: [
    NgIf,
    NgForOf,
    NgClass,
    Textarea,
    Divider,
    ToggleSwitch,
    FormsModule,
    ReactiveFormsModule,
    Tooltip
  ],
  templateUrl: './question-answer.component.html',
  styleUrl: './question-answer.component.scss'
})
export class QuestionAnswerComponent implements OnInit , OnChanges  {
  @Input() index: number = 0;
  @Input() question: any;
  @Output() removeQuestion = new EventEmitter<number>();
  @Output() hasAtLeastOneCorrect = new EventEmitter<boolean>();
  @Output() formModified = new EventEmitter<boolean>();

  questionForm!: FormGroup;
  selectedCorrectIndexes: Set<number> = new Set<number>();
  toggleStates: boolean[] = [];
  allQuestions: RequestAssignmentSubQuestionDTO[] = [];
  originalQuestionData: any;
  isPatched=false;
  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.questionForm = this.fb.group({
      question: ['', Validators.required],
      answers: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ])
    });

    this.toggleStates = [false, false, false, false];

  }

  ngOnInit(): void {

    // console.log('Index',this.index);

    this.questionForm.valueChanges.subscribe(() => {
      this.isFormModified();
    });
  }

  getQuections(q:any){
    this.allQuestions = q;
    // console.log('** question ',this.index ,' = ' ,this.allQuestions[this.index]);
    this.patchData();
  }


  call(){
    // console.log(  "index with all qa onChange" ,   this.index, this.allQuestions);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['question'] && changes['question'].currentValue) {
      // console.log('selected user is (onchnage)', this.question);
      // console.log(  "index with all qa onChange" ,   this.index, this.allQuestions);
      this.isPatched = false;
      this.patchData();

    }
  }


  get answers(): FormArray {
    return this.questionForm.get('answers') as FormArray;
  }

  addAnswer(): void {
    this.answers.push(this.fb.control('', Validators.required));
    this.toggleStates.push(false);
    this.isFormModified();
  }

  removeAnswer(index: number): void {
    if (index >= 4) {
      this.answers.removeAt(index);
      this.toggleStates.splice(index, 1);
      this.selectedCorrectIndexes.delete(index);
      this.isFormModified();
    }
  }

  onToggleChange(value: boolean, index: number): void {
    if (value) {
      this.selectedCorrectIndexes.add(index);
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: `Answer ${index + 1} marked as correct!`
      });
    } else {
      this.selectedCorrectIndexes.delete(index);
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: `Answer ${index + 1} unmarked from correct answers!`
      });
    }

    this.hasAtLeastOneCorrect.emit(this.selectedCorrectIndexes.size > 0);
    this.isFormModified();
  }

  resetEmitor(){
    this.formModified.emit(false);
  }

  onRemoveQuestion(): void {
    this.removeQuestion.emit(this.index);
    this.formModified.emit(true);
  }

  isControlInvalid(controlName: string): boolean {
    const control = this.questionForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isAnswerInvalid(index: number): boolean {
    const control = this.answers.at(index);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getData(): RequestAssignmentSubQuestionDTO | null {
    this.questionForm.markAllAsTouched();

    if (this.questionForm.invalid || this.selectedCorrectIndexes.size === 0) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Please fill in all required fields and select at least one correct answer.'
      });
      this.hasAtLeastOneCorrect.emit(false);
      return null;
    }

    const question = this.questionForm.get('question')?.value;
    const answersArray = this.answers.value;
    const correctIndexes = Array.from(this.selectedCorrectIndexes);

    const answers: RequestAssignmentAnswersDTO[] = answersArray.map((answer: string, index: number) => ({
      answer: answer,
      isCorrect: correctIndexes.includes(index)
    }));

    return {
      question: question,
      answers: answers
    };
  }
  resetForm(): void {
    this.questionForm.reset();
    // Clear and reinitialize the answers FormArray
    const answersArray = this.questionForm.get('answers') as FormArray;
    while (answersArray.length !== 0) {
      answersArray.removeAt(0);
    }

    // Add default 4 answers with validation
    for (let i = 0; i < 4; i++) {
      answersArray.push(this.fb.control('', Validators.required));
    }

    // Reset toggle states and selected indexes
    this.toggleStates = [false, false, false, false];
    this.selectedCorrectIndexes.clear();

    // Emit false since no correct answers are selected
    this.hasAtLeastOneCorrect.emit(false);

    this.isPatched=false;
  }


  patchData() {
    if (this.question) {
      this.questionForm.patchValue({
        question: this.question.question
      });

      // Clear current answers
      const answersArray = this.questionForm.get('answers') as FormArray;
      while (answersArray.length !== 0) {
        answersArray.removeAt(0);
      }

      this.toggleStates = [];
      this.selectedCorrectIndexes.clear();

      // Add answers from input data
      this.question.answers.forEach((ans: any, index: number) => {
        answersArray.push(this.fb.control(ans.answer, Validators.required));
        this.toggleStates.push(ans.isCorrect);
        if (ans.isCorrect) {
          this.selectedCorrectIndexes.add(index);
        }
      });

      // Emit if at least one correct
      this.hasAtLeastOneCorrect.emit(this.selectedCorrectIndexes.size > 0);

      this.originalQuestionData = JSON.parse(JSON.stringify(this.question));
    }
    this.isPatched=true;
  }



  isFormModified(): boolean {

    if(this.isPatched){

      if (!this.originalQuestionData || !this.questionForm) {
        this.formModified.emit(false)
        return false;
      }

      const currentQuestion = this.questionForm.get('question')?.value;
      const currentAnswers = this.answers.controls.map((ctrl, index) => ({
        answer: ctrl.value,
        isCorrect: this.selectedCorrectIndexes.has(index)
      }));

      const originalAnswers = this.originalQuestionData.answers.map((ans: any) => ({
        answer: ans.answer,
        isCorrect: ans.isCorrect
      }));

      // Compare question text
      if (currentQuestion !== this.originalQuestionData.question) {
        this.formModified.emit(true)
        return true;
      }

      // Compare answers array length
      if (currentAnswers.length !== originalAnswers.length) {
        this.formModified.emit(true)
        return true;
      }

      // Compare each answer
      for (let i = 0; i < currentAnswers.length; i++) {
        if (
          currentAnswers[i].answer !== originalAnswers[i].answer ||
          currentAnswers[i].isCorrect !== originalAnswers[i].isCorrect
        ) {
          this.formModified.emit(true)
          return true;
        }
      }
      this.formModified.emit(false)
      return false;
    }
    else{
      return false;
    }
    }

}
