import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-recordings',
  imports: [
    RouterOutlet
  ],
  templateUrl: './recordings.component.html',
  styleUrl: './recordings.component.scss',
  standalone:true
})
export class RecordingsComponent {

}
