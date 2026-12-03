import type { JobApplicationListITem } from "./JobApplicationListITem.js";

export interface JobApplicationList {
    companyId : string;
    applicants : JobApplicationListITem[];
}