import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JobApplication } from '../data/DTOs/JobApplication';
import { EntityServices } from './entity-services';
import { API_URL } from '../../api.constants';
import { JobApplicationList } from '../data/DTOs/JobApplicationList';

@Injectable({
  providedIn: 'root',
})
export class JobApplicationServices extends EntityServices {
    create(jobApp : JobApplication, jobId : string) : Observable<unknown> {
        const formData = new FormData();
        formData.append("userId", jobApp.userId);
        formData.append("file", jobApp.file);
        return this.http.post(`${API_URL}/jobs/${jobId}/newJobApplication`, formData);
    }

    getByJob(companyId : string, jobId : string) : Observable<JobApplicationList> {
        return this.http.get<JobApplicationList>(`${API_URL}/companies/${companyId}/jobs/${jobId}`);
    }
}
