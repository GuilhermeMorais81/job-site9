import { afterNextRender, Component, inject, Input, OnInit, signal } from '@angular/core';
import { UserServices } from '../../services/user-services';
import { Router } from '@angular/router';
import { JobServices } from '../../services/job-services';
import { JobSummary } from '../../data/DTOs/JobSummary';
import { JobListing } from '../job-listing/job-listing';

@Component({
  imports: [JobListing],
  selector: 'app-display-company-jobs',
  styleUrl: './display-company-jobs.css',
  templateUrl: './display-company-jobs.html',
})
export class DisplayCompanyJobs implements OnInit {
  private _userServices = inject(UserServices);
  private _jobServices = inject(JobServices);
  private router = inject(Router);
  private _jobs = signal<JobSummary[]>([]);
  @Input() id!: string;

  constructor() {
    afterNextRender(() => {
      if(!this._userServices.isUserCompany())
        this.router.navigateByUrl("/");
    })
  }

  ngOnInit(): void {
    this._jobServices.getByCompany(this.id).subscribe({
      next: (data) => this._jobs.set(data),
      error: (e) => {}
    })
  }
  

}
