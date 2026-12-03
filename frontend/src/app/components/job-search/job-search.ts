import { Component, inject, signal } from '@angular/core';
import { LocalStorageServices } from '../../services/local-storage-services';
import { Display } from '../display/display';

@Component({
  imports: [Display],
  selector: 'app-job-search',
  styleUrl: './job-search.css',
  templateUrl: './job-search.html',
})
export class JobSearch {
  private localStrServices = inject(LocalStorageServices);
  query = signal<string>("");
  
  get notFound() : boolean  {
    return !this.query();
  }

  ngOnInit(): void {
    this.query.set(this.localStrServices.getItem("query")!);
  }
}
