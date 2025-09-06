import { Component } from '@angular/core';
import {AssignmentsHomeComponent} from '../assignments-home/assignments-home.component';

@Component({
  selector: 'app-assignments-context',
  imports: [
    AssignmentsHomeComponent
  ],
  templateUrl: './assignments-context.component.html',
  styleUrl: './assignments-context.component.scss',
  standalone:true
})
export class AssignmentsContextComponent {

}
