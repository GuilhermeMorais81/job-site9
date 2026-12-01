import { Component, inject, OnInit, signal } from '@angular/core';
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

  private _jobs = signal<JobSummary[]>([]);
  private _jobServices = inject(JobServices);
  private _messageServices = inject(MessageServices);

  ngOnInit(): void {
    this._jobServices.listJobs().subscribe({
      next: (data) => this._jobs.set(data),
      error: (error) => {}
    })
  }
}
