import { Injectable } from '@angular/core';

export interface ReviewFinding {
  severity: 'High' | 'Medium' | 'Low';
  category: string;
  title: string;
  explanation: string;
  recommendation: string;
}

@Injectable({ providedIn: 'root' })
export class ReviewRulesService {
  analyze(code: string): ReviewFinding[] {
    const findings: ReviewFinding[] = [];
    if (/\.subscribe\s*\(/.test(code) && !/takeUntil|takeUntilDestroyed|async\s+pipe|first\s*\(/.test(code)) {
      findings.push({ severity: 'High', category: 'RxJS', title: 'Subscription lifecycle may be unmanaged', explanation: 'A direct subscription was detected without an obvious teardown pattern.', recommendation: 'Prefer the async pipe or takeUntilDestroyed() where appropriate to reduce memory-leak risk.' });
    }
    if (/ChangeDetectionStrategy\.Default/.test(code)) {
      findings.push({ severity: 'Medium', category: 'Performance', title: 'Default change detection is explicitly selected', explanation: 'The component may perform more checks than necessary for highly interactive views.', recommendation: 'Evaluate OnPush change detection when the component can follow immutable input and event-driven patterns.' });
    }
    if (/\[innerHTML\]\s*=/.test(code)) {
      findings.push({ severity: 'High', category: 'Security', title: 'Dynamic HTML requires careful sanitization', explanation: 'Rendering HTML dynamically can create XSS risk when content is not trusted.', recommendation: 'Prefer plain text rendering or trusted, sanitized content and avoid bypassSecurityTrustHtml unless strictly necessary.' });
    }
    if (/img\s+[^>]*src=/.test(code) && !/alt=/.test(code)) {
      findings.push({ severity: 'Medium', category: 'Accessibility', title: 'Image appears to be missing alt text', explanation: 'Images without appropriate alternative text can be inaccessible to screen-reader users.', recommendation: 'Add meaningful alt text or use an empty alt attribute for decorative images.' });
    }
    if (code.length > 8000) {
      findings.push({ severity: 'Low', category: 'Maintainability', title: 'Large code sample detected', explanation: 'Large components can become difficult to test and maintain.', recommendation: 'Consider extracting reusable components, services, and domain-specific logic into focused units.' });
    }
    if (!findings.length) {
      findings.push({ severity: 'Low', category: 'General', title: 'No obvious issues detected by the demo rules', explanation: 'The lightweight local analyzer did not find common patterns requiring attention.', recommendation: 'Use this as a starting point and connect a secure backend AI provider for deeper semantic review.' });
    }
    return findings;
  }
}
