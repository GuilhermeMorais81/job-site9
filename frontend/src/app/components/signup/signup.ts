import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserCreationReq } from '../../data/DTOs/UserCreationReq';
import { MessageServices } from '../../services/message-services';
import { SharedServices } from '../../services/shared-services';
import { UIMessage } from '../ui-message/ui-message';
import { UserServices } from '../../services/user-services';
import { UserLoginRes } from '../../data/DTOs/UserLoginRes';

@Component({
  imports: [FormsModule, UIMessage],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  
  private _messageServices = inject(MessageServices);
  private _sharedServices = inject(SharedServices);
  private _userServices = inject(UserServices);
  @ViewChild('signUpForm') form! : NgForm;

  buildUser() : UserCreationReq {
    let aux = this.form.value;
    if(!aux.type) aux.type = false;
    return {
      name : aux.name,
      email: aux.email,
      password : aux.password,
      isCompany: aux.type
    }
  }

  signUp() : void {
    if(!this._userServices.isUserLogged) {
      this._userServices.signUp(this.buildUser()).subscribe({
        next: (data) => this.successSignUp(data),
        error: (e) => 
          this._messageServices.throwMessage(e.error.message, "danger")
      });
    }
    else 
      this._messageServices.throwMessage(
        "Você não pode se cadastrar enquanto estiver logado", 
        "danger"
      );
  }

  private successSignUp(data : UserLoginRes) {
    this._userServices.logIn(data);
    this._messageServices.throwMessage("Conta criada com sucesso", "success");
    this._sharedServices.redirectAndReload(2000, "/");
  }

  
}
