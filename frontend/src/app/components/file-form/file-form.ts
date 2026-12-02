import { Component, EventEmitter, inject, model, OnInit, Output, signal, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageServices } from '../../services/message-services';
import { UIMessage } from '../ui-message/ui-message';


@Component({
  imports: [FormsModule, UIMessage],
  selector: 'app-file-form',
  styleUrl: './file-form.css',
  templateUrl: './file-form.html',
})
export class FileForm implements OnInit {
  @ViewChild('fileForm') form! : NgForm;
  private _messageServices = inject(MessageServices);
  title = model.required<string>();
  label = model.required<string>();
  @Output() fileSent = new EventEmitter<any>();
  selectedFile = signal<File | null>(null);

  whenUpload(event : Event) {
    const input = event.target as HTMLInputElement;
    if(input.files && input.files.length > 0) 
      this.selectedFile.set(input.files[0]);
  }

  ngOnInit(): void {
    if(!this.title())
      this.title.set("Exportar arquivo");
    if(!this.label())
      this.label.set("Selecione um arquivo");
  }

  send() : void {
    this.fileSent.emit(this.selectedFile());
  }
}
