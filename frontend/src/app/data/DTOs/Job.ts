import { UserSummary } from "./UserSummary";


export interface Job {
    id : string;
    company : UserSummary;
    title : string;
    description : string;
    salary : string;
    createdAt: Date;
}