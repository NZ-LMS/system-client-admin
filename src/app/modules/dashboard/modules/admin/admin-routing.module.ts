import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {UserManagementComponent} from './components/user-management/user-management.component';
import {CourseManagementComponent} from './components/course-management/course-management.component';
import {StudentManagementComponent} from './components/student-management/student-management.component';
import {ReportComponent} from './components/report/report.component';
import {TrainerManagementComponent} from './components/trainer-management/trainer-management.component';
import {IntakeManagementComponent} from './components/intake-management/intake-management.component';
import {IntakeContextComponent} from './components/intake-management/intake-context/intake-context.component';
import {ManageInstalmentsComponent} from './components/intake-management/inner-items/all-intakes/inner-items/manage-instalments/manage-instalments.component';
import {SuccessStoryManagementComponent} from './components/success-story-management/success-story-management.component';
import {FaqManagementComponent} from './components/faq-management/faq-management.component';
import {AllSucceessStoryRequestsComponent} from './components/success-story-management/inner-items/all-succeess-story-requests/all-succeess-story-requests.component';
import {AllSuccessStoryComponent} from './components/success-story-management/inner-items/all-success-story/all-success-story.component';
import {UserRolesComponent} from './components/user-management/inner-items/user-roles/user-roles.component';
import {SystemUsersComponent} from './components/user-management/inner-items/system-users/system-users.component';
import {GetInTouchComponent} from './components/get-in-touch/get-in-touch.component';
import {SeenMailsComponent} from './components/get-in-touch/inner-items/seen-mails/seen-mails.component';
import {UnseenMailsComponent} from './components/get-in-touch/inner-items/unseen-mails/unseen-mails.component';
import {AllStudentsComponent} from './components/student-management/inner-items/all-students/all-students.component';
import {AllAssignemtRequestsComponent} from './components/student-management/inner-items/all-assignemt-requests/all-assignemt-requests.component';
import {AllFaqsComponent} from './components/faq-management/inner-items/all-faqs/all-faqs.component';
import {OutstandingPaymentsListComponent} from './components/payament-req-management/inner-items/outstanding-payments-list/outstanding-payments-list.component';
import {PayamentReqManagementComponent} from './components/payament-req-management/payament-req-management.component';
import {PendingPaymentRequestsComponent} from './components/payament-req-management/inner-items/pending-payment-requests/pending-payment-requests.component';

const routes: Routes = [
  {path: '', redirectTo: '/dashboard/process/admin/user-management', pathMatch: 'full'},
  {path: 'user-management', component: UserManagementComponent,
    children: [
      { path: '', redirectTo: 'roles', pathMatch: 'full' },
      { path: 'roles', component: UserRolesComponent },
      { path: 'system-users', component: SystemUsersComponent }
    ]

  },
  {path: 'course-management', component: CourseManagementComponent},

  {path: 'student-management', component: StudentManagementComponent,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: AllStudentsComponent },
      { path: 'assignment-request-list', component: AllAssignemtRequestsComponent },
    ]
  },
  {path: 'payment-management', component: PayamentReqManagementComponent,
    children: [
      { path: '', redirectTo: 'pending-request-list', pathMatch: 'full' },
      { path: 'pending-request-list', component: PendingPaymentRequestsComponent },
      { path: 'outstanding-payments-list', component: OutstandingPaymentsListComponent }
    ]
  },
  {path: 'trainer-management', component: TrainerManagementComponent},

  {path: 'success-story-management', component: SuccessStoryManagementComponent,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: AllSuccessStoryComponent },
      { path: 'request-list', component: AllSucceessStoryRequestsComponent }
    ]
  },
  {path: 'mail-management', component: GetInTouchComponent,
    children: [
      { path: '', redirectTo: 'seen-mails', pathMatch: 'full' },
      { path: 'seen-mails', component: SeenMailsComponent },
      { path: 'unseen-mails', component: UnseenMailsComponent }
    ]
  },

  {path: 'faq-management', component: FaqManagementComponent,
    children: [
      { path: '', redirectTo: 'all-faqs', pathMatch: 'full' },
      { path: 'all-faqs', component: AllFaqsComponent },
    ]

  },
  {path: 'report', component: ReportComponent},

  {path: 'intake-management', component: IntakeManagementComponent, loadChildren: () => [
          {path: '', redirectTo: 'context', pathMatch: 'full'},
          {path:'context',component:IntakeContextComponent},
      { path: 'manage-instalments/:courseName/:intake/:id/:price/:instalmentEnabled', component: ManageInstalmentsComponent }
        ]},



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
