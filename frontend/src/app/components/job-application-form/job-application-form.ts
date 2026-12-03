import { afterNextRender, Component, inject, model, signal } from '@angular/core';
import { FileForm } from '../file-form/file-form';
import { JobApplicationServices } from '../../services/job-application-services';
import { JobApplication } from '../../data/DTOs/JobApplication';
import { UserServices } from '../../services/user-services';
import { Router } from '@angular/router';
import { MessageServices } from '../../services/message-services';
import { SharedServices } from '../../services/shared-services';

@Component({
  imports: [FileForm],
  selector: 'app-job-application-form',
  styleUrl: './job-application-form.css',
  templateUrl: './job-application-form.html',
})
export class JobApplicationForm {
  private _jobApplicationServices = inject(JobApplicationServices);
  private _userServices = inject(UserServices);
  private _sharedServices = inject(SharedServices);
  private _messageServices = inject(MessageServices);
  private router = inject(Router);
  jobId = model.required<string>();
  forbiddenAcess = signal<boolean>(false);

  constructor() {
    afterNextRender(() => {
      if(!this._userServices.isUserLogged)
        this.router.navigateByUrl("/login");
      if(this._userServices.isUserCompany())
        this.forbiddenAcess.set(true);
    })
  }

  buildJobApply(file : File) : JobApplication {
    return {
      userId: this._userServices.getId()!,
      file: file
    }
  }


  apply(file : File) : void {
    if(!this.forbiddenAcess()) {
      this._jobApplicationServices.create(this.buildJobApply(file), this.jobId()).subscribe({
        next: () => this.successApply(),
        error: (e) => this._messageServices.throwMessage(e.error.message, "danger")
      });
    }
  }

  successApply() : void {
    this._messageServices.throwMessage("Curriculo enviado com sucesso", "success");
    this._sharedServices.redirectAndReload(2000, "/");
  }
}
