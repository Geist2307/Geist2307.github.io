import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education } from '../content/education';
import { Icon } from '../ui/icon';
import { PageHeader } from '../ui/page-header';

@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, PageHeader],
  styles: `
    .degrees {
      display: grid;
      gap: var(--space-lg);
    }
    .degree-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs) var(--space-lg);
      margin-top: var(--space-sm);
    }
    .meta li {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .modules {
      margin: var(--space-sm) 0 var(--space-lg);
    }
    .thesis {
      display: grid;
      gap: var(--space-xxs);
      padding: var(--space-md);
    }
    .documents {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
      margin-top: var(--space-lg);
    }
  `,
  template: `
    <app-page-header
      [eyebrow]="education.header.eyebrow"
      [title]="education.header.title"
      [subtitle]="education.header.subtitle"
    />

    <div class="section wrap degrees">
      @for (degree of education.degrees; track degree.title) {
        <article class="card">
          <div class="degree-head">
            <h2 class="title-l">{{ degree.title }}</h2>
            <span class="chip chip--fill">{{ degree.result }}</span>
          </div>

          <ul class="meta caption secondary">
            <li><app-icon name="home" [size]="14" /> {{ degree.university }}</li>
            <li><app-icon name="calendar" [size]="14" /> {{ degree.period }}</li>
            @if (degree.honour) {
              <li><app-icon name="award" [size]="14" /> {{ degree.honour }}</li>
            }
          </ul>

          <hr class="divider" />

          <p class="overline">{{ education.modulesLabel }}</p>
          <ul class="chips modules">
            @for (module of degree.modules; track module) {
              <li class="chip">{{ module }}</li>
            }
          </ul>

          <div class="card card--tint thesis">
            <p class="overline">{{ degree.thesis.label }}</p>
            <p class="body-emphasis">{{ degree.thesis.title }}</p>
            <p class="caption secondary">{{ degree.thesis.grade }}</p>
          </div>

          <div class="documents">
            @for (doc of degree.documents; track doc.path) {
              <a
                class="btn btn--sm btn--secondary"
                [href]="doc.path"
                [attr.download]="doc.download ? '' : null"
                [attr.target]="doc.download ? null : '_blank'"
              >
                <app-icon [name]="doc.icon" [size]="14" /> {{ doc.label }}
              </a>
            }
          </div>
        </article>
      }
    </div>
  `,
})
export class EducationPage {
  protected readonly education = education;
}
