import { Component, input, model, OnInit, signal } from '@angular/core';
import { JobSummary } from '../../data/DTOs/JobSummary';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-job-listing',
  styleUrl: './job-listing.css',
  templateUrl: './job-listing.html',
})
export class JobListing {
  emptyMessage = model.required<string>();
  jobs = model.required<JobSummary[]>();
  title = model<string>();
  routerPrefix = model.required<string>();
}
