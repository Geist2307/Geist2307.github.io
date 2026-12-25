import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** The label, title and optional subtitle above a section. */
@Component({
  selector: 'app-section-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-bottom: var(--space-lg);
    }
    h2 {
      margin-top: var(--space-xs);
    }
    p.subtitle {
      margin-top: var(--space-xs);
      max-width: 640px;
    }
  `,
  template: `
    @if (label()) {
      <p class="overline">{{ label() }}</p>
    }
    <h2 class="title-l">{{ title() }}</h2>
    @if (subtitle()) {
      <p class="subtitle secondary">{{ subtitle() }}</p>
    }
  `,
})
export class SectionHeader {
  readonly label = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
}
