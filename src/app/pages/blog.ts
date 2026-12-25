import { ChangeDetectionStrategy, Component } from '@angular/core';
import { blog } from '../content/blog';
import { Icon } from '../ui/icon';
import { PageHeader } from '../ui/page-header';

@Component({
  selector: 'app-blog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, PageHeader],
  styles: `
    .list {
      display: grid;
      gap: var(--space-md);
      margin-top: var(--space-md);
    }
    .tutorial {
      display: grid;
      grid-template-columns: 48px minmax(0, 1fr);
      gap: var(--space-md);
    }
    .number {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: var(--radius-md);
      background: var(--brand-fill);
      color: var(--on-fill);
      font-weight: 700;
    }
    .desc {
      margin: var(--space-sm) 0 var(--space-md);
    }
    .concepts {
      margin: var(--space-xs) 0 var(--space-md);
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm) var(--space-md);
    }
    .coming-soon {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      border-style: dashed;
      background: transparent;
      color: var(--text-secondary);
    }
    .prompt {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-md);
      margin-top: var(--space-xl);
    }
    @media (max-width: 640px) {
      .tutorial {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
  template: `
    <app-page-header
      [eyebrow]="blog.header.eyebrow"
      [title]="blog.header.title"
      [subtitle]="blog.header.subtitle"
    />

    <div class="section wrap">
      <p class="overline">{{ blog.sectionLabel }}</p>

      <div class="list">
        @for (tutorial of blog.tutorials; track tutorial.url; let i = $index) {
          <article class="card tutorial">
            <span class="number" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
            <div>
              <h2 class="title-m">{{ tutorial.title }}</h2>
              <p class="caption secondary">{{ tutorial.language }}</p>
              <p class="desc">{{ tutorial.description }}</p>
              <p class="overline">{{ blog.conceptsLabel }}</p>
              <ul class="chips concepts">
                @for (concept of tutorial.concepts; track concept) {
                  <li class="chip">{{ concept }}</li>
                }
              </ul>
              <div class="links">
                <a class="link" [href]="tutorial.page" target="_blank" rel="noopener">
                  {{ blog.linkLabel }} <app-icon name="external" [size]="14" />
                </a>
                <a class="link secondary" [href]="tutorial.url" target="_blank" rel="noopener">
                  <app-icon name="github" [size]="14" /> {{ blog.sourceLabel }}
                </a>
              </div>
            </div>
          </article>
        }

        <div class="card coming-soon">
          <app-icon name="edit" [size]="18" />
          <p>{{ blog.comingSoon }}</p>
        </div>
      </div>

      <div class="card card--tint prompt">
        <p class="body-emphasis">{{ blog.githubPrompt.text }}</p>
        <a class="btn btn--sm btn--inverse" [href]="blog.githubPrompt.url" target="_blank" rel="noopener">
          <app-icon name="github" /> {{ blog.githubPrompt.linkLabel }}
        </a>
      </div>
    </div>
  `,
})
export class BlogPage {
  protected readonly blog = blog;
}
