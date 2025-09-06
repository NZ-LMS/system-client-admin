import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardContextComponent} from './components/dashboard-context/dashboard-context.component';
import {DashboardDefaultComponent} from './components/dashboard-default/dashboard-default.component';

const routes: Routes = [
  {path: '', redirectTo: '/dashboard/process/home', pathMatch: 'full'},
  {
    path: 'process', component: DashboardContextComponent, children: [
      {path: '', redirectTo: '/dashboard/process/home', pathMatch: 'full'},
      {path: 'home', component: DashboardDefaultComponent},
      {
        path: 'trainer',
        loadChildren: () => import('./modules/trainer/trainer.module').then(e => e.TrainerModule)
      },
      {
        path: 'admin',
        loadChildren: () => import('./modules/admin/admin.module').then(e => e.AdminModule)
      },
      {
        path:'profile',
        loadChildren:()=>import('./modules/profile/profile.module').then(e=>e.ProfileModule)
      }
      // {
      //   path: 'my-courses', component: MyCoursesComponent, loadChildren: () => [
      //     {path: '', redirectTo: 'context', pathMatch: 'full'},
      //     {path: 'context', loadComponent: () => MyCourseContextComponent},
      //     {path: 'details', loadComponent: () => MyCourseSingleDetailsComponent},
      //   ]
      // },
      // {
      //   path: 'recordings', component: RecordingsComponent, loadChildren: () => [
      //     {path: '', redirectTo: 'context', pathMatch: 'full'},
      //     {path: 'context', loadComponent: () => RecordingsContextComponent}
      //   ]
      // },
      // {
      //   path: 'assignments', component: AssignmentsComponent, loadChildren: () => [
      //     {path: '', redirectTo: 'context', pathMatch: 'full'},
      //     {path:'context',component:AssignmentsContextComponent}
      //   ]
      // },
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
