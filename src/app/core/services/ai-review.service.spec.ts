import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { AiReviewResponse, AiReviewService } from './ai-review.service';
import { ReviewFinding, ReviewRulesService } from './review-rules.service';

describe('AiReviewService', () => {
  const findings: ReviewFinding[] = [
    { severity: 'High', category: 'RxJS', title: 'First', explanation: 'Why', recommendation: 'Fix' },
    { severity: 'Low', category: 'General', title: 'Second', explanation: 'Why', recommendation: 'Fix' }
  ];
  let service: AiReviewService;
  let rules: jasmine.SpyObj<ReviewRulesService>;

  beforeEach(() => {
    rules = jasmine.createSpyObj<ReviewRulesService>('ReviewRulesService', ['analyze']);
    rules.analyze.and.returnValue(findings);
    TestBed.configureTestingModule({ providers: [{ provide: ReviewRulesService, useValue: rules }] });
    service = TestBed.inject(AiReviewService);
  });

  it('returns the findings from the rules, with a summary, in mock mode', fakeAsync(() => {
    let response: AiReviewResponse | undefined;
    service.review('some code').subscribe(value => (response = value));
    tick(700);

    expect(rules.analyze).toHaveBeenCalledOnceWith('some code');
    expect(response?.findings).toEqual(findings);
    expect(response?.summary).toContain('identified 2 area(s)');
    expect(response?.provider).toBe('Mock AI');
  }));

  it('waits 700 ms before responding, then completes', fakeAsync(() => {
    const next = jasmine.createSpy('next');
    const complete = jasmine.createSpy('complete');
    service.review('some code').subscribe({ next, complete });

    tick(699);
    expect(next).not.toHaveBeenCalled();

    tick(1);
    expect(next).toHaveBeenCalledTimes(1);
    expect(complete).toHaveBeenCalledTimes(1);
  }));
});
