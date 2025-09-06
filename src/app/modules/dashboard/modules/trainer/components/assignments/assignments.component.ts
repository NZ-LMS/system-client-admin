import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-assignments',
  imports: [
    RouterOutlet
  ],
  templateUrl: './assignments.component.html',
  styleUrl: './assignments.component.scss',
  standalone:true
})
export class AssignmentsComponent {

}
