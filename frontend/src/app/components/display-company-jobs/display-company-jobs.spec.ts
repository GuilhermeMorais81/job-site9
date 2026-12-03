import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DisplayCompanyJobs } from './display-company-jobs';

describe('DisplayCompanyJobs', () => {
  let component: DisplayCompanyJobs;
  let fixture: ComponentFixture<DisplayCompanyJobs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayCompanyJobs],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayCompanyJobs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
