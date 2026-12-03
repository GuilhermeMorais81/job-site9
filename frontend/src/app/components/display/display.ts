import { Component, inject, input, Input, OnInit, signal } from '@angular/core';
import { JobSummary } from '../../data/DTOs/JobSummary';
import { JobServices } from '../../services/job-services';
import { JobListing } from '../job-listing/job-listing';

@Component({
  imports: [JobListing],
  selector: 'app-display',
  styleUrl: './display.css',
  templateUrl: './display.html',
})
export class Display implements OnInit {
  private _jobs = signal<JobSummary[]>([]);
  private _jobServices = inject(JobServices);

  ngOnInit(): void {
    this.getAll();
  }

  getAll() : void {
    this._jobServices.listJobs().subscribe({
      next: (data) => this._jobs.set(data),
      error: (error) => {}
    })
  }
}
