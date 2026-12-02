import { afterNextRender, Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { JobCreation } from '../../data/DTOs/JobCreation';
import { UserServices } from '../../services/user-services';
import { UserLoginRes } from '../../data/DTOs/UserLoginRes';
import { Router } from '@angular/router';
import { JobServices } from '../../services/job-services';
import { SharedServices } from '../../services/shared-services';
import { MessageServices } from '../../services/message-services';
import { UIMessage } from '../ui-message/ui-message';

@Component({
  imports: [FormsModule, UIMessage],
  selector: 'app-job-form',
  styleUrl: './job-form.css',
  templateUrl: './job-form.html',
})
export class JobForm {
  @ViewChild('jobForm') form! : NgForm;
  private _userServices = inject(UserServices);
  private _router = inject(Router);
  private _sharedServices = inject(SharedServices);
  private _messageServices = inject(MessageServices);
  private _user = signal<UserLoginRes | null>(this._userServices.getUser());
  private _jobServices = inject(JobServices);

  constructor() {
    afterNextRender(() => {
      if(!this._userServices.isUserCompany()) 
      this._router.navigateByUrl("/login");
    })
  }

  buildJob(): JobCreation {
    let aux = this.form.value;
    return {
      companyId: this._user()?.id!,
      title: aux.title,
      description: !aux.description ? null : aux.description,
      salary: aux.salary
    }
  }

  create() : void {
    this._jobServices.create(this.buildJob()).subscribe({
      next: () => this.successCreate(),
      error: (e) => this._messageServices.throwMessage(e.error.message, "danger")
    });
  }

  successCreate() : void {
    this._messageServices.throwMessage("Vaga criada com sucesso", "success");
    this._sharedServices.msgBeforeRedirect(2000, "/");
  }
}
