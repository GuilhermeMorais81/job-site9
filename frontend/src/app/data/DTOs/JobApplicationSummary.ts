import { UserSummary } from "./UserSummary";

export interface JobApplicationSummary {
    applicant : UserSummary,
    job : string;
}