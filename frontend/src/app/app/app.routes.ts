import { Routes } from '@angular/router';
import { Display } from '../components/display/display';
import { Detail } from '../components/detail/detail';
import { Login } from '../components/login/login';
import { Signup } from '../components/signup/signup';
import { JobForm } from '../components/job-form/job-form';
import { JobSearch } from '../components/job-search/job-search';
import { DisplayCompanyJobs } from '../components/display-company-jobs/display-company-jobs';
import { JobApplicationListing } from '../components/job-application-listing/job-application-listing';

export const routes: Routes = [
    {
        path: '',
        component: Display,
        title: 'tela inicial · jobsite'
    },
    {
        path: 'detail',
        component: Detail,
    },
    {
        path: 'login',
        component: Login,
        title: 'Log in · jobsite'
    },
    {
        path: 'signup',
        component: Signup,
        title: 'Criar conta · jobsite'
    },
    {
        path: 'jobs/:id',
        component:Detail
    },
    {
        path:"create-job",
        component:JobForm
    },
    {
        path: "job-search",
        component:JobSearch
    },
    {
        path: "company/:id/jobs",
        component:DisplayCompanyJobs
    },
    {
        path:"companies/:companyId/jobs/:jobId",
        component:JobApplicationListing
    }
];