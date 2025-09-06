import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TrainerMyCoursesComponent} from './components/trainer-my-courses/trainer-my-courses.component';
import {RecordingsComponent} from './components/recordings/recordings.component';
import {RecordingContextComponent} from './components/recordings/inner-items/recording-context/recording-context.component';
import {AssignmentsComponent} from './components/assignments/assignments.component';
import {
  AssignmentsContextComponent
} from './components/assignments/inner-items/assignments-context/assignments-context.component';
import {CreateAssignmentComponent} from './components/assignments/inner-items/create-assignment/create-assignment.component';

const routes: Routes = [
  {path: '', redirectTo: '/dashboard/process/trainer/courses', pathMatch: 'full'},
  {path: 'courses', component: TrainerMyCoursesComponent},
  {
    path: 'recordings', component: RecordingsComponent, loadChildren: () => [
      {path: '', redirectTo: 'context', pathMatch: 'full'},
      {path: 'context', loadComponent: () => RecordingContextComponent}
    ]
  },
  {
    path: 'assignments', component: AssignmentsComponent, loadChildren: () => [
      {path: '', redirectTo: 'context', pathMatch: 'full'},
      {path:'context',component:AssignmentsContextComponent},
      {path:'create-assignment/:id/:isLessonId/:intakeId',component:CreateAssignmentComponent},
      {path:'create-assignment',component:CreateAssignmentComponent}
    ]
  },


];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainerRoutingModule { }
