import { Component, inject, input, Input, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobSummary } from '../../data/DTOs/JobSummary';
import { JobServices } from '../../services/job-services';
import { MessageServices } from '../../services/message-services';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-display',
  styleUrl: './display.css',
  templateUrl: './display.html',
})
export class Display implements OnInit {
  query = input("");
  emptyMessage = input("");
  private _jobs = signal<JobSummary[]>([]);
  private _jobServices = inject(JobServices);

  ngOnInit(): void {
    !this.query() ? this.getAll() : this.getFiltered();
  }

  getAll() : void {
    this._jobServices.listJobs().subscribe({
      next: (data) => this._jobs.set(data),
      error: (error) => {}
    })
  }

  getFiltered() : void {
    this._jobServices.getByTitle(this.query()).subscribe({
      next: (data) => this._jobs.set(data),
      error: (error) => {}
    })
  }
}
