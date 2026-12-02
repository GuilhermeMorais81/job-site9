import { inject, Injectable, signal } from '@angular/core';
import { UserLoginRes } from '../data/DTOs/UserLoginRes';
import { LocalStorageServices } from './local-storage-services';
import { Observable } from 'rxjs';
import { EntityServices } from './entity-services';
import { UserCreationReq } from '../data/DTOs/UserCreationReq';
import { API_URL } from '../../api.constants';
import { UserLogin } from '../data/DTOs/UserLogin';
import { Router } from '@angular/router';

@Injectable({
    providedIn:'root'
})
export class UserServices extends EntityServices {
    private _localStrServices = inject(LocalStorageServices);
    private router = inject(Router);
    private _user = signal<UserLoginRes | null>(this._localStrServices.getItem("user"));
    private _isUserLogged = 
        signal<boolean>(this._user() !== null);
        
    signUp(user : UserCreationReq) : Observable<UserLoginRes> {
        return this.http.post<UserLoginRes>(`${API_URL}/users`, user);
    }

    signIn(user : UserLogin) : Observable<UserLoginRes> {
        return this.http.post<UserLoginRes>(`${API_URL}/users/login`, user);
    }

    get isUserLogged() : boolean {
        return this._isUserLogged();
    }

    logIn(user : UserLoginRes) {
        this._localStrServices.setItem("user", user);
        this._isUserLogged.set(true);
        console.log(this.isUserLogged)
    }


    logOut() : void {
        this._localStrServices.removeItem("user");
        window.location.reload();
    }

    getUser() : UserLoginRes | null {
        console.log(this.isUserLogged)
        return this.isUserLogged ? 
            this._localStrServices.getItem("user") : 
            null;
    }

    getId() : string | null {
        return this._user()?.id!;
    }

    isUserCompany() : boolean {
        return !this._isUserLogged() ? false : this._user()?.isCompany!;
    }

}
