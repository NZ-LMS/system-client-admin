import {Component, EventEmitter, Output, signal} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {Badge} from 'primeng/badge';
import {Button, ButtonDirective} from 'primeng/button';
import {FileUpload, UploadEvent} from 'primeng/fileupload';
import {FloatLabel} from 'primeng/floatlabel';
import {NgForOf, NgIf} from '@angular/common';
import {ProgressBar} from 'primeng/progressbar';
import {Textarea} from 'primeng/textarea';
import {Toast} from 'primeng/toast';
import {PrimeNG} from 'primeng/config';
import {MessageService} from 'primeng/api';
import {FormArray, FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {InputTextarea} from 'primeng/inputtextarea';

@Component({
  selector: 'app-recordings-update-dialog',
  imports: [
    Dialog,
    Badge,
    Button,
    FileUpload,
    NgForOf,
    NgIf,
    ProgressBar,
    Toast,
    ButtonDirective,
    ReactiveFormsModule,
    InputTextarea
  ],
  templateUrl: './recordings-update-dialog.component.html',
  standalone: true,
  styleUrl: './recordings-update-dialog.component.scss'
})
export class RecordingsUpdateDialogComponent {
  visible: boolean = false;

  files: any[] = [];
  uploadedFiles: any[] = [];

  totalSize: number = 0;
  totalSizePercent: number = 0;
  resourcesValue!: string;
  form: FormGroup;

  resourceTexts = signal<string[]>(['']);

  constructor(private config: PrimeNG, private messageService: MessageService, private fb: FormBuilder) {
    this.form = this.fb.group({
      resources: this.fb.array([''])
    })
  }

  ngOnInit() {
  }

  get resources() {
    return this.form.get('resources') as FormArray;
  }

  addResource() {
    if (this.canAddResource()) {
      this.resources.push(this.fb.control(''));
    }
  }

  canAddResource(): boolean {
    const lastIndex = this.resources.length - 1;
    if (lastIndex < 0) return true;

    const lastValue = this.resources.at(lastIndex).value;
    return lastValue.trim() !== '';
  }

  getFormattedIndex(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }

  async updateTextFields(index: number, value: any) {
    const updatedResources = [...this.resourceTexts()];
    updatedResources[index] = value.target.value;
    await this.resourceTexts.set(updatedResources);
    console.log(value.target.value)
    console.log(this.resourceTexts())
  }

  choose(event: Event, callback: Function): void {
    callback();
  }

  onRemoveTemplatingFile(event: Event, file: any, removeFileCallback: Function, index: number): void {
    removeFileCallback(event, index);
    this.totalSize -= parseInt(this.formatSize(file.size));
    this.totalSizePercent = this.totalSize / 10;
  }

  onClearTemplatingUpload(clear: Function): void {
    clear();
    this.totalSize = 0;
    this.totalSizePercent = 0;
  }

  onTemplatedUpload(): void {
    this.messageService.add({severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000});
  }

  onSelectedFiles(event: any): void {
    this.files = event.currentFiles;
    this.files.forEach((file: any) => {
      this.totalSize += parseInt(this.formatSize(file.size));
    });
    this.totalSizePercent = this.totalSize / 10;
  }

  uploadEvent(callback: Function): void {
    callback();
  }

  formatSize(bytes: number): string {
    const k = 1024;
    const dm = 3;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  // resources upload method
  onUpload(event: UploadEvent) {
    this.messageService.add({severity: 'info', summary: 'Success', detail: 'File Uploaded with Basic Mode'});
  }

  showDialog() {
    this.visible = true
  }

  hideDialog(): void {
    this.visible = false;
    this.resourceTexts.set([''])
  }

  getPerfectNumber(index: number) {
    let i = ++index
    if (i < 10) {
      return '0' + i;
    } else {
      return i;
    }
  }
}
