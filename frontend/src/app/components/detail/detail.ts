import { afterNextRender, Component, inject, Input, OnInit, signal } from '@angular/core';
import { Job } from '../../data/DTOs/Job';
import { JobServices } from '../../services/job-services';
import { FormsModule } from '@angular/forms';
import { FileForm } from '../file-form/file-form';
import { JobApplicationForm } from '../job-application-form/job-application-form';
import { UserServices } from '../../services/user-services';
import { DatePipe } from '@angular/common';

@Component({
  imports: [FormsModule, JobApplicationForm, DatePipe],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  @Input() id! : string;
  job = signal<Job | null>(null);
  private _notFound = signal<boolean>(true);
  private _jobServices = inject(JobServices);
  private _userServices = inject(UserServices);
  private _isCompany = signal<boolean>(false);

  get notFound() : boolean {
    return this._notFound();
  }

  get noDescription() : boolean {
    return this.job()?.description === null;
  }

  constructor() {
    afterNextRender(() => {
      this._isCompany.set(this._userServices.isUserCompany());
    })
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
