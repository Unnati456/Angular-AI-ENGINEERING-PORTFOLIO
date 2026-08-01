import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, NgClass } from '@angular/common';
import { AiReviewService, AiReviewResponse } from '../../core/services/ai-review.service';

@Component({
  standalone: true,
  imports: [FormsModule, AsyncPipe, NgClass],
  template: `
    <section class="review-page">
      <div class="review-header">
        <span class="eyebrow">AI-ASSISTED ANGULAR CODE REVIEW</span>
        <h1>Review Angular code like an engineering partner.</h1>
        <p>Paste a component or service. The local demo analyzer checks common RxJS, performance, accessibility, security, and maintainability patterns.</p>
      </div>

      <div class="review-layout">
        <form class="panel" (ngSubmit)="runReview()">
          <label for="code">Angular / TypeScript code</label>
          <textarea id="code" name="code" [(ngModel)]="code" rows="20" aria-describedby="review-help"></textarea>
          <p id="review-help" class="hint">No code leaves your browser in mock mode.</p>
          <button class="button primary" type="submit" [disabled]="loading()">{{ loading() ? 'Reviewing…' : 'Run AI-assisted review' }}</button>
        </form>

        <section class="panel results" aria-live="polite">
          <h2>Review results</h2>
          @if (result(); as response) {
            <p class="summary">{{ response.summary }}</p>
            <p class="provider">Provider: {{ response.provider }}</p>
            @for (finding of response.findings; track finding.title) {
              <article class="finding" [ngClass]="finding.severity.toLowerCase()">
                <div class="finding-top"><span class="badge">{{ finding.severity }}</span><span>{{ finding.category }}</span></div>
                <h3>{{ finding.title }}</h3>
                <p>{{ finding.explanation }}</p>
                <strong>Recommendation</strong>
                <p>{{ finding.recommendation }}</p>
              </article>
            }
          } @else {
            <div class="empty-state"><h3>Ready when you are.</h3><p>Paste Angular code and run the review to see structured engineering feedback.</p></div>
          }
        </section>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CodeReviewComponent {
  private readonly ai = inject(AiReviewService);
  readonly loading = signal(false);
  readonly result = signal<AiReviewResponse | null>(null);
  code = `import { Component, ChangeDetectionStrategy } from '@angular/core';\n\n@Component({\n  selector: 'app-example',\n  template: '<img src="avatar.png">',\n  changeDetection: ChangeDetectionStrategy.Default\n})\nexport class ExampleComponent {\n  loadData() {\n    this.service.getData().subscribe(data => console.log(data));\n  }\n}`;

  runReview(): void {
    this.loading.set(true);
    this.ai.review(this.code).subscribe({
      next: response => { this.result.set(response); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
