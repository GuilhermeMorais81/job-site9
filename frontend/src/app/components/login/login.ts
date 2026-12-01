import { Component, inject, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MessageServices } from '../../services/message-services';
import { UserServices } from '../../services/user-services';
import { UIMessage } from '../ui-message/ui-message';
import { UserLogin } from '../../data/DTOs/UserLogin';
import { UserLoginRes } from '../../data/DTOs/UserLoginRes';

@Component({
  imports: [FormsModule, RouterLink, UIMessage],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  @ViewChild('loginForm') form! : NgForm;
  private _messageServices = inject(MessageServices);
  private _userServices = inject(UserServices);

  buildUser() : UserLogin {
    let aux = this.form.value;
    return {
      email: aux.email,
      password: aux.password
    }
  }

  logIn() : void {
    this._userServices.signIn(this.buildUser()).subscribe({
      next: (data) => this.successLogin(data),
      error: (e) => this._messageServices.throwMessage(e.error.message, "danger")
    })
  }

  private successLogin(data : UserLoginRes) {
    this._userServices.logIn(data);
    window.location.href= "/";
  }
}
