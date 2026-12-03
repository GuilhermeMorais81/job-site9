import { afterNextRender, Component, inject, Input, OnInit, signal } from '@angular/core';
import { UserServices } from '../../services/user-services';
import { Router } from '@angular/router';
import { JobApplicationList } from '../../data/DTOs/JobApplicationList';
import { JobApplicationServices } from '../../services/job-application-services';
import { API_URL } from '../../../api.constants';

@Component({
  imports: [],
  selector: 'app-job-application-listing',
  styleUrl: './job-application-listing.css',
  templateUrl: './job-application-listing.html',
})
export class JobApplicationListing implements OnInit {
  @Input() companyId!: string;
  @Input() jobId!: string;
  private _router = inject(Router);
  private _jobApplicationServices = inject(JobApplicationServices);
  private _userServices = inject(UserServices);
  private _jobApplications = signal<JobApplicationList>(
    {
      companyId: this.companyId, 
      applicants:[]
    }
  );

  API = API_URL;

  constructor() {
    afterNextRender(() => {
      if(!this._userServices.isUserCompany() || this._userServices.getId() !== this.companyId)
        this._router.navigateByUrl("/");
    })
  }

  isEmpty() : boolean {
    return this._jobApplications().applicants.length === 0;
  }

  ngOnInit(): void {
    this._jobApplicationServices.getByJob(this.companyId, this.jobId).subscribe({
      next:(data) => this._jobApplications.set(data),
      error: (e) => {}
    });
  }

  
}
