
import { Component, model, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ui-message',
  styleUrl: './ui-message.css',
  templateUrl: './ui-message.html',
})
export class UIMessage implements OnInit {
  msgTypes : string[] = [
    'primary',
    'success',
    'warning',
    'danger',
    'info'
  ]
  msgType = model.required<string>();
  text = model.required<string | undefined>();
  ngOnInit(): void {
    this.checkMessage();
  }

  checkMessage() : void {
    if(!this.msgType() || !this.msgTypes.includes(this.msgType()))
      this.msgType.set('light');
    if(!this.text()) this.text.set("No text provided.")
  }
}
