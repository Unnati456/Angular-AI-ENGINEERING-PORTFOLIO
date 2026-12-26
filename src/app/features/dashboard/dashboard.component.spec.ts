import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
  });

  it('has one main heading', () => {
    expect(page.querySelectorAll('h1').length).toBe(1);
  });

  it('links to the code review page', () => {
    expect(page.querySelector('.button.primary')!.getAttribute('href')).toBe('/code-review');
  });

  it('opens the GitHub link safely in a new tab', () => {
    const link = page.querySelector('.button.secondary')!;

    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('lists the four technical capabilities', () => {
    const headings = Array.from(page.querySelectorAll('article h2'), heading => heading.textContent);

    expect(headings).toEqual(['Architecture', 'Performance', 'Quality', 'AI Engineering']);
  });
});
