import { Router } from "express";
import { createJob, getBySearch, getJob, listJobs, listJobsByCompany } from "../controllers/JobController.js";

export const jobRoutes = Router();

jobRoutes.get('/jobs/get-all', listJobs);
jobRoutes.get('/jobs/:id', getJob);
jobRoutes.post('/jobs', createJob);
jobRoutes.get('/jobs/search/title=:title', getBySearch);
jobRoutes.get('/companies/:id/jobs', listJobsByCompany);