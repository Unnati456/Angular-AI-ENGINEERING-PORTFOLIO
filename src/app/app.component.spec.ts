import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent and routes', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    await router.navigateByUrl(url);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const activeLinks = Array.from(page.querySelectorAll('nav a.active'), link => link.textContent);
    return { page, router, activeLinks };
  }

  it('shows the header, main area and footer', async () => {
    const { page } = await open('/');

    expect(page.querySelector('header .brand')!.textContent).toContain('Angular AI Lab');
    expect(page.querySelector('nav')!.getAttribute('aria-label')).toBe('Primary navigation');
    expect(page.querySelector('main')).not.toBeNull();
    expect(page.querySelector('footer')).not.toBeNull();
  });

  it('loads the dashboard at the home address', async () => {
    const { page, activeLinks } = await open('/');

    expect(page.querySelector('main .hero')).not.toBeNull();
    expect(activeLinks).toEqual(['Portfolio']);
  });

  it('loads the code review page', async () => {
    const { page, activeLinks } = await open('/code-review');

    expect(page.querySelector('main .review-page')).not.toBeNull();
    expect(activeLinks).toEqual(['AI Code Review']);
  });

  it('sends unknown addresses to the home page', async () => {
    const { page, router } = await open('/does-not-exist');

    expect(router.url).toBe('/');
    expect(page.querySelector('main .hero')).not.toBeNull();
  });
});
