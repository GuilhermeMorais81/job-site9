import { Injectable } from '@angular/core';
import { EntityServices } from './entity-services';
import { Observable } from 'rxjs';
import { JobSummary } from '../data/DTOs/JobSummary';
import { API_URL } from '../../api.constants';

@Injectable({
  providedIn: 'root',
})
export class JobServices extends EntityServices {
    listJobs() : Observable<JobSummary[]> {
        return this.http.get<JobSummary[]>(`${API_URL}/jobs`);
    }
}
