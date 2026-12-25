import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** The heading block at the top of the Education, Projects and Data Science Corner pages. */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      background: var(--surface);
      border-bottom: 1px solid var(--stroke);
      padding: var(--space-2xl) 0 var(--space-xl);
    }
    h1 {
      margin-top: var(--space-xs);
    }
    p.subtitle {
      margin-top: var(--space-sm);
      max-width: 640px;
    }
  `,
  template: `
    <div class="wrap">
      <p class="overline">{{ eyebrow() }}</p>
      <h1 class="title-xl">{{ title() }}</h1>
      <p class="subtitle secondary">{{ subtitle() }}</p>
    </div>
  `,
})
export class PageHeader {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
