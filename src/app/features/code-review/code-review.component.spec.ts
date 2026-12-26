import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { AiReviewResponse, AiReviewService } from '../../core/services/ai-review.service';
import { CodeReviewComponent } from './code-review.component';

describe('CodeReviewComponent', () => {
  const response: AiReviewResponse = {
    summary: 'Two areas to review.',
    provider: 'Mock AI',
    findings: [
      { severity: 'High', category: 'RxJS', title: 'Unmanaged subscription', explanation: 'It may leak.', recommendation: 'Use the async pipe.' },
      { severity: 'Medium', category: 'Accessibility', title: 'Missing alt text', explanation: 'Not announced.', recommendation: 'Add alt text.' }
    ]
  };
  let fixture: ComponentFixture<CodeReviewComponent>;
  let page: HTMLElement;
  let review$: Subject<AiReviewResponse>;
  let ai: jasmine.SpyObj<AiReviewService>;

  const button = () => page.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const submit = () => {
    button().click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    review$ = new Subject<AiReviewResponse>();
    ai = jasmine.createSpyObj<AiReviewService>('AiReviewService', ['review']);
    ai.review.and.returnValue(review$);

    await TestBed.configureTestingModule({
      imports: [CodeReviewComponent],
      providers: [{ provide: AiReviewService, useValue: ai }]
    }).compileComponents();

    fixture = TestBed.createComponent(CodeReviewComponent);
    page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('starts with sample code and an empty results panel', () => {
    expect(page.querySelector('textarea')!.value).toContain('ExampleComponent');
    expect(page.querySelector('.empty-state')).not.toBeNull();
    expect(page.querySelectorAll('.finding').length).toBe(0);
  });

  it('labels the code box and announces results to screen readers', () => {
    const textarea = page.querySelector('textarea')!;

    expect(page.querySelector('label')!.htmlFor).toBe(textarea.id);
    expect(page.querySelector(`#${textarea.getAttribute('aria-describedby')}`)).not.toBeNull();
    expect(page.querySelector('.results')!.getAttribute('aria-live')).toBe('polite');
  });

  it('reviews the code the user typed', () => {
    const textarea = page.querySelector('textarea')!;
    textarea.value = 'const answer = 42;';
    textarea.dispatchEvent(new Event('input'));
    submit();

    expect(ai.review).toHaveBeenCalledOnceWith('const answer = 42;');
  });

  it('disables the button while the review is running', () => {
    submit();
    expect(button().disabled).toBeTrue();
    expect(button().textContent).toContain('Reviewing');

    review$.next(response);
    fixture.detectChanges();
    expect(button().disabled).toBeFalse();
    expect(button().textContent).toContain('Run AI-assisted review');
  });

  it('shows the summary and each finding', () => {
    submit();
    review$.next(response);
    fixture.detectChanges();

    const findings = page.querySelectorAll('.finding');
    expect(page.querySelector('.empty-state')).toBeNull();
    expect(page.querySelector('.summary')!.textContent).toContain('Two areas to review.');
    expect(page.querySelector('.provider')!.textContent).toContain('Mock AI');
    expect(findings.length).toBe(2);
    expect(findings[0].classList).toContain('high');
    expect(findings[0].textContent).toContain('Unmanaged subscription');
    expect(findings[0].textContent).toContain('Use the async pipe.');
    expect(findings[1].classList).toContain('medium');
  });

  it('lets the user try again after an error', () => {
    submit();
    review$.error(new Error('Service unavailable'));
    fixture.detectChanges();

    expect(button().disabled).toBeFalse();
    expect(page.querySelector('.empty-state')).not.toBeNull();
  });
});
