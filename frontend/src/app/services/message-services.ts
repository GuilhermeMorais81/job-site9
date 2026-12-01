import { Injectable, signal} from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class MessageServices {
    triggerMessage = signal<boolean>(false);
    messageText = signal<string>('');
    messageType = signal<string>('');

    throwMessage(text : string, type : string) {
        this.messageType.set(type)
        this.messageText.set(text);
        this.triggerMessage.set(true);
        setTimeout(() => this.clear(), 5000);
    }

    clear() : void {
        this.messageText.set('');
        this.messageType.set('');
        this.triggerMessage.set(false);
    }
}
