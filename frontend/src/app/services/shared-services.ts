import { inject, Injectable, Service } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn:'root'
})
export class SharedServices {
    private router = inject(Router);
    msgBeforeRedirect(time : number, destiny : string) {
        setTimeout(() => this.router.navigate([destiny]), time);
    }  

    redirectAndReload(time : number, destiny : string) {
        setTimeout(() => window.location.href = destiny, time);
    }
}
