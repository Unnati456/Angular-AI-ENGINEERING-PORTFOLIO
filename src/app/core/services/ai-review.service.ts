import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ReviewFinding, ReviewRulesService } from './review-rules.service';

export interface AiReviewResponse {
  summary: string;
  findings: ReviewFinding[];
  provider: 'Mock AI' | 'Backend AI';
}

@Injectable({ providedIn: 'root' })
export class AiReviewService {
  private readonly rules = inject(ReviewRulesService);

  review(code: string): Observable<AiReviewResponse> {
    const findings = this.rules.analyze(code);
    return of({
      summary: `The AI-assisted review identified ${findings.length} area(s) worth reviewing. This demo combines deterministic Angular checks with an AI-ready service boundary.`,
      findings,
      provider: 'Mock AI' as const
    }).pipe(delay(700));
  }
}
