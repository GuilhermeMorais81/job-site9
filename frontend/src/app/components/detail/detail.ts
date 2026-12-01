import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Job } from '../../data/DTOs/Job';
import { JobServices } from '../../services/job-services';

@Component({
  imports: [],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  @Input() id! : string;
  job = signal<Job | null>(null);
  private _notFound = signal<boolean>(true);
  private _jobServices = inject(JobServices);

  get notFound() : boolean {
    return this._notFound();
  }

  get noDescription() : boolean {
    return this.job()?.description === null;
  }

  ngOnInit(): void {
    this._jobServices.getOne(this.id).subscribe({
      next: (data) => {
        this.job.set(data);
        this._notFound.set(false);
      },
      error: (e) => {}
    });
  }
}
