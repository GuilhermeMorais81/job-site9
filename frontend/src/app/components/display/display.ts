import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobSummary } from '../../data/models/JobSummary';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-display',
  styleUrl: './display.css',
  templateUrl: './display.html',
})
export class Display implements OnInit {
  ngOnInit(): void {
    this.jobs.set(
      [
  {
    id: "e72a4b89-1234-4b8c-9a1f-4b123456789a",
    title: "Senior Frontend Developer",
    createdAt: new Date("2026-11-15T09:00:00.000Z"),
    company: "Acme Corporation"
  },
  {
    id: "b83c5d90-2345-4c9d-8b2e-5c23456789ab",
    title: "Backend Software Engineer",
    createdAt: new Date("2026-11-20T10:30:00.000Z"),
    company: "Globex Tech"
  },
  {
    id: "c94d6e01-3456-4d0e-9c3f-6d3456789abc",
    title: "Full Stack Developer",
    createdAt: new Date("2026-11-25T14:15:00.000Z"),
    company: "Initech Systems"
  },
  {
    id: "d05e7f12-4567-5e1f-8d40-7e456789abcd",
    title: "DevOps Engineer",
    createdAt: new Date("2026-11-28T08:00:00.000Z"),
    company: "Stark Industries"
  },
  {
    id: "e16f8a23-5678-6f2a-9e51-8f56789abcde",
    title: "Data Scientist",
    createdAt: new Date("2026-11-29T11:45:00.000Z"),
    company: "Wayne Enterprises"
  },
  {
    id: "f27a9b34-6789-7a3b-8f62-9a6789abcdef",
    title: "UI/UX Designer",
    createdAt: new Date("2026-11-30T16:20:00.000Z"),
    company: "Hooli"
  },
  {
    id: "038b0c45-7890-8b4c-9a73-0b7890abcdef",
    title: "Product Manager",
    createdAt: new Date("2026-12-01T08:30:00.000Z"),
    company: "Pied Piper"
  },
  {
    id: "149c1d56-8901-9c5d-8b84-1c8901abcdef",
    title: "Systems Administrator",
    createdAt: new Date("2026-11-10T12:00:00.000Z"),
    company: "Cyberdyne Systems"
  },
  {
    id: "250d2e67-9012-0d6e-9c95-2d9012abcdef",
    title: "Mobile App Developer",
    createdAt: new Date("2026-11-12T09:15:00.000Z"),
    company: "Massive Dynamic"
  },
  {
    id: "361e3f78-0123-1e7f-8da6-3ea123abcdef",
    title: "Cloud Security Specialist",
    createdAt: new Date("2026-11-18T13:40:00.000Z"),
    company: "Umbrella Corporation"
  }
]
    )
  }

  jobs = signal<JobSummary[]>([]);

}
