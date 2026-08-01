import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div>
        <span class="eyebrow">ENTERPRISE ANGULAR ENGINEERING</span>
        <h1>Build. Review. Optimize. Learn.</h1>
        <p class="lead">A portfolio project showcasing production-minded Angular architecture and a small AI-assisted code review workflow.</p>
        <div class="actions">
          <a class="button primary" routerLink="/code-review">Try AI Code Review</a>
          <a class="button secondary" href="https://github.com/" target="_blank" rel="noopener">View GitHub</a>
        </div>
      </div>
      <div class="hero-card" aria-label="Engineering metrics">
        <div><strong>Angular 20</strong><span>Standalone architecture</span></div>
        <div><strong>RxJS + NgRx</strong><span>Reactive state patterns</span></div>
        <div><strong>AI-assisted</strong><span>Code review workflow</span></div>
      </div>
    </section>

    <section class="section-grid" aria-label="Technical capabilities">
      <article><h2>Architecture</h2><p>Feature-based routing, lazy loading, strict TypeScript, reusable services, and separation of concerns.</p></article>
      <article><h2>Performance</h2><p>OnPush change detection, lazy-loaded routes, code splitting, efficient state flows, and bundle budgets.</p></article>
      <article><h2>Quality</h2><p>Unit testing, linting, accessible UI patterns, code review, maintainability, and CI-ready scripts.</p></article>
      <article><h2>AI Engineering</h2><p>AI-assisted Angular code review with structured findings, severity levels, and actionable recommendations.</p></article>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {}
