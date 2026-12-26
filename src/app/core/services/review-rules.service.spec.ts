import { TestBed } from '@angular/core/testing';
import { ReviewRulesService } from './review-rules.service';

describe('ReviewRulesService', () => {
  let service: ReviewRulesService;
  const categories = (code: string) => service.analyze(code).map(finding => finding.category);

  beforeEach(() => {
    service = TestBed.inject(ReviewRulesService);
  });

  describe('RxJS', () => {
    it('flags a subscription without teardown as high severity', () => {
      const [finding] = service.analyze('this.users$.subscribe(users => this.users = users);');

      expect(finding.category).toBe('RxJS');
      expect(finding.severity).toBe('High');
    });

    ['takeUntilDestroyed()', 'takeUntil(this.destroy$)', 'first()'].forEach(operator => {
      it(`accepts a subscription that uses ${operator}`, () => {
        expect(categories(`this.users$.pipe(${operator}).subscribe();`)).not.toContain('RxJS');
      });
    });
  });

  describe('Performance', () => {
    it('flags default change detection', () => {
      expect(categories('changeDetection: ChangeDetectionStrategy.Default')).toEqual(['Performance']);
    });

    it('accepts OnPush change detection', () => {
      expect(categories('changeDetection: ChangeDetectionStrategy.OnPush')).not.toContain('Performance');
    });
  });

  describe('Security', () => {
    it('flags an innerHTML binding as high severity', () => {
      const [finding] = service.analyze('<div [innerHTML]="content"></div>');

      expect(finding.category).toBe('Security');
      expect(finding.severity).toBe('High');
    });
  });

  describe('Accessibility', () => {
    it('flags an image without alt text', () => {
      expect(categories('<img src="avatar.png">')).toEqual(['Accessibility']);
    });

    it('accepts an image with alt text', () => {
      expect(categories('<img src="avatar.png" alt="Profile photo">')).not.toContain('Accessibility');
    });
  });

  describe('Maintainability', () => {
    it('flags code longer than 8000 characters', () => {
      expect(categories('a'.repeat(8001))).toEqual(['Maintainability']);
    });

    it('accepts code of exactly 8000 characters', () => {
      expect(categories('a'.repeat(8000))).not.toContain('Maintainability');
    });
  });

  it('returns one general finding when nothing is wrong', () => {
    expect(categories('export class CleanComponent {}')).toEqual(['General']);
  });

  it('returns every issue found and leaves out the general finding', () => {
    const code = `
      <img src="avatar.png">
      <div [innerHTML]="content"></div>
      ChangeDetectionStrategy.Default
      this.users$.subscribe();
    `;

    expect(categories(code)).toEqual(['RxJS', 'Performance', 'Security', 'Accessibility']);
  });
});
