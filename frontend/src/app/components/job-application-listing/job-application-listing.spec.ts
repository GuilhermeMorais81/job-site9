import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobApplicationListing } from './job-application-listing';

describe('JobApplicationListing', () => {
  let component: JobApplicationListing;
  let fixture: ComponentFixture<JobApplicationListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobApplicationListing],
    }).compileComponents();

    fixture = TestBed.createComponent(JobApplicationListing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
