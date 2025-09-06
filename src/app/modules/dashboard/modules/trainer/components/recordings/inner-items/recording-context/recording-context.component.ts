import { Component } from '@angular/core';
import {RecordingHomeComponent} from '../recording-home/recording-home.component';

@Component({
  selector: 'app-recording-context',
  imports: [
    RecordingHomeComponent
  ],
  templateUrl: './recording-context.component.html',
  styleUrl: './recording-context.component.scss',
  standalone:true
})
export class RecordingContextComponent {

}
