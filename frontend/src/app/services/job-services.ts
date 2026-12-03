import { Injectable } from '@angular/core';
import { EntityServices } from './entity-services';
import { Observable } from 'rxjs';
import { JobSummary } from '../data/DTOs/JobSummary';
import { API_URL } from '../../api.constants';
import { Job } from '../data/DTOs/Job';
import { JobCreation } from '../data/DTOs/JobCreation';

@Injectable({
  providedIn: 'root',
})
export class JobServices extends EntityServices {
    listJobs() : Observable<JobSummary[]> {
        return this.http.get<JobSummary[]>(`${API_URL}/jobs`);
    }

    getOne(id : string): Observable<Job> {
        return this.http.get<Job>(`${API_URL}/jobs/${id}`);
    }

    create(job : JobCreation) : Observable<Job> {
        return this.http.post<Job>(`${API_URL}/jobs`, job);
    }

    getByTitle(title : string) : Observable<JobSummary[]> {
        return this.http.get<JobSummary[]>(`${API_URL}/jobs/search/title=${title}`);
    }

    getByCompany(companyId : string) : Observable<JobSummary[]> {
        return this.http.get<JobSummary[]>(`${API_URL}/companies/${companyId}/jobs`);
    }
}
