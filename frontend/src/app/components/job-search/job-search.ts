import { Component, inject, signal } from '@angular/core';
import { LocalStorageServices } from '../../services/local-storage-services';
import { Display } from '../display/display';
import { JobServices } from '../../services/job-services';
import { JobSummary } from '../../data/DTOs/JobSummary';
import { JobListing } from '../job-listing/job-listing';

@Component({
  imports: [JobListing],
  selector: 'app-job-search',
  styleUrl: './job-search.css',
  templateUrl: './job-search.html',
})
export class JobSearch {
  private _jobs = signal<JobSummary[]>([]);
  private localStrServices = inject(LocalStorageServices);
  query = signal<string>("");
  private _jobServices = inject(JobServices);
  
  get notFound() : boolean  {
    return !this.query();
  }

  ngOnInit(): void {
    this.query.set(this.localStrServices.getItem("query")!);
    if(!this.notFound)
      this.getFiltered();
  }

  getFiltered() : void {
    this._jobServices.getByTitle(this.query()).subscribe({
      next: (data) => this._jobs.set(data),
      error: (error) => {}
    })
  }
}
