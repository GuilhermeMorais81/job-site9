import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, RouterLink, RouterOutlet, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ReadAloud } from '../read-aloud/read-aloud';
import { UserServices } from '../services/user-services';
import { UserLoginRes } from '../data/DTOs/UserLoginRes';
import { LucideUser } from '@lucide/angular';
import { LocalStorageServices } from '../services/local-storage-services';


@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, FormsModule, ReadAloud, LucideUser],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private _localStorageServices = inject(LocalStorageServices);
  private _router = inject(Router);
  private _userServices = inject(UserServices);
  private _user = signal<UserLoginRes | null>(this._userServices.getUser());
  private _query = signal<string>('');

  logOut() {
    this._userServices.logOut();
  }

  catchQuery(event : Event) {
    const raw = event.target as HTMLInputElement;
    this._query.set(raw.value);
  }

  sendQuery() : void {
    if(this._query()) {
      this._localStorageServices.setItem("query", this._query());
      this._router.url === "/job-search" ? 
        window.location.reload() : 
        this._router.navigateByUrl("/job-search");
    }
  }
}
