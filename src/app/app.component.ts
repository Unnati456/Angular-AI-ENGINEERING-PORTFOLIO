import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/" aria-label="Angular AI Engineering Portfolio home">Angular AI Lab</a>
      <nav aria-label="Primary navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Portfolio</a>
        <a routerLink="/code-review" routerLinkActive="active">AI Code Review</a>
      </nav>
    </header>
    <main class="page-shell"><router-outlet /></main>
    <footer class="footer">Built with Angular, TypeScript, RxJS, SCSS and a lightweight AI-assisted workflow.</footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {}
