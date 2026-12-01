import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UIMessage } from './ui-message';

describe('UIMessage', () => {
  let component: UIMessage;
  let fixture: ComponentFixture<UIMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UIMessage],
    }).compileComponents();

    fixture = TestBed.createComponent(UIMessage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
