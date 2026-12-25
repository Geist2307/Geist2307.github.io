import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { home } from '../content/home';
import { site } from '../content/site';
import { Icon } from '../ui/icon';
import { SectionHeader } from '../ui/section-header';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SectionHeader],
  styleUrl: './home.css',
  template: `
    <section class="hero">
      <div class="wrap hero-inner">
        <div>
          <p class="overline">{{ home.hero.eyebrow }}</p>
          <h1 class="hero-name">
            @for (line of home.hero.nameLines; track line) {
              <span>{{ line }}</span>
            }
          </h1>
          <p class="hero-tagline secondary">{{ home.hero.tagline }}</p>

          <ul class="chips hero-contacts">
            <li>
              <a class="chip chip--outline" [href]="'mailto:' + site.email">
                <app-icon name="mail" [size]="14" /> {{ site.email }}
              </a>
            </li>
            <li>
              <a class="chip chip--outline" [href]="site.linkedIn" target="_blank" rel="noopener">
                <app-icon name="linkedin" [size]="14" /> LinkedIn
              </a>
            </li>
            <li>
              <span class="chip chip--outline">
                <app-icon name="pin" [size]="14" /> {{ site.location }}
              </span>
            </li>
          </ul>

          <div class="hero-actions">
            <a class="btn btn--primary" [href]="site.cvPath" download>
              <app-icon name="download" /> {{ site.cvLabel }}
            </a>
            <a class="btn btn--secondary" routerLink="/portfolio">
              {{ home.hero.projectsLabel }} <app-icon name="arrow-right" />
            </a>
          </div>
        </div>

        <div class="hero-photo">
          <img
            [src]="home.hero.photo"
            [alt]="home.hero.photoAlt"
            width="1080"
            height="1080"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>

    <section class="wrap stats" aria-label="Highlights">
      @for (stat of home.stats; track stat.label) {
        <div class="card stat">
          <p class="stat-value">{{ stat.value }}</p>
          <p class="caption secondary">{{ stat.label }}</p>
        </div>
      }
    </section>

    <section class="section wrap">
      <app-section-header [label]="home.about.label" [title]="home.about.title" />
      <div class="card about">
        <p class="about-body" [innerHTML]="home.about.body"></p>
        <ul class="chips">
          @for (pill of home.about.pills; track pill) {
            <li class="chip chip--tint">{{ pill }}</li>
          }
        </ul>
      </div>
    </section>

    <section class="section wrap">
      <app-section-header [label]="home.timeline.label" [title]="home.timeline.title" />
      <ol class="timeline">
        @for (item of home.timeline.items; track item.title) {
          <li class="timeline-item">
            <span class="icon-badge"><app-icon [name]="item.icon" [size]="18" /></span>
            <div class="card timeline-card">
              <p class="overline">{{ item.period }}</p>
              <h3 class="title-m">{{ item.title }}</h3>
              <p class="caption secondary">{{ item.place }}</p>
              <p class="timeline-desc">{{ item.description }}</p>
              @if (item.badge) {
                <span class="chip chip--fill">{{ item.badge }}</span>
              }
            </div>
          </li>
        }
      </ol>
    </section>

    <section class="section wrap">
      <app-section-header [label]="home.skills.label" [title]="home.skills.title" />
      <div class="skills">
        @for (group of home.skills.groups; track group.name) {
          <div class="card skill">
            <div class="skill-head">
              <span class="icon-badge"><app-icon [name]="group.icon" [size]="18" /></span>
              <h3 class="body-emphasis">{{ group.name }}</h3>
            </div>
            <ul class="chips">
              @for (tag of group.tags; track tag) {
                <li class="chip">{{ tag }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </section>

    <section class="section wrap">
      <app-section-header [label]="home.publications.label" [title]="home.publications.title" />
      <div class="stack">
        @for (pub of home.publications.items; track pub.url) {
          <div class="card publication">
            <div>
              <p class="overline">{{ pub.journal }}</p>
              <h3 class="body-emphasis publication-title">{{ pub.title }}</h3>
              <p class="caption secondary">{{ pub.meta }}</p>
            </div>
            <a class="btn btn--sm btn--secondary" [href]="pub.url" target="_blank" rel="noopener">
              {{ home.publications.linkLabel }} <app-icon name="external" [size]="14" />
            </a>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly home = home;
  protected readonly site = site;
}
