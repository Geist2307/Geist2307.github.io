import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { home } from '../content/home';
import { site } from '../content/site';
import { Icon } from '../ui/icon';
import { SectionHeader } from '../ui/section-header';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, SectionHeader],
  styleUrl: './home.css',
  template: `
    <section class="hero">
      <div class="wrap hero-inner">
        <div>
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

    <section class="section wrap">
      <div class="card about">
        <p class="overline">{{ home.about.eyebrow }}</p>
        <h2 class="about-title" [innerHTML]="home.about.title"></h2>
        <p class="about-body" [innerHTML]="home.about.body"></p>
      </div>
    </section>

    <section class="section wrap">
      <app-section-header [label]="home.timeline.label" [title]="home.timeline.title" />
      <div
        class="wheel"
        (keydown.arrowLeft)="step(1, $event)"
        (keydown.arrowRight)="step(-1, $event)"
      >
        <div class="wheel-nav">
          <button
            class="wheel-step"
            type="button"
            [attr.aria-disabled]="!earlier()"
            (click)="step(1)"
          >
            <app-icon class="wheel-arrow wheel-arrow--left" name="arrow-right" [size]="18" />
            <span class="wheel-step-body">
              @if (earlier(); as item) {
                <span class="overline">{{ home.timeline.earlierLabel }}</span>
                <span class="wheel-step-text">{{ item.period }} · {{ item.title }}</span>
              } @else {
                <span class="wheel-step-text">{{ home.timeline.atStart }}</span>
              }
            </span>
          </button>

          <span class="wheel-count caption secondary">
            {{ timeline.length - active() }} / {{ timeline.length }}
          </span>

          <button
            class="wheel-step wheel-step--later"
            type="button"
            [attr.aria-disabled]="!later()"
            (click)="step(-1)"
          >
            <span class="wheel-step-body">
              @if (later(); as item) {
                <span class="overline">{{ home.timeline.laterLabel }}</span>
                <span class="wheel-step-text">{{ item.period }} · {{ item.title }}</span>
              } @else {
                <span class="wheel-step-text">{{ home.timeline.atLatest }}</span>
              }
            </span>
            <app-icon class="wheel-arrow" name="arrow-right" [size]="18" />
          </button>
        </div>

        <div class="wheel-stage" aria-live="polite">
          @for (item of timeline; track item.title; let i = $index) {
            <article
              class="timeline-item"
              [hidden]="i !== active()"
              [class.enter-from-right]="i === active() && direction() === -1"
              [class.enter-from-left]="i === active() && direction() === 1"
            >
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
            </article>
          }
        </div>
      </div>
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

  /** The journey, latest first: the wheel opens on the current role. */
  protected readonly timeline = [...home.timeline.items].reverse();
  protected readonly active = signal(0);
  /** Which way the last step went, so the card turns in from that side. */
  protected readonly direction = signal<-1 | 0 | 1>(0);
  protected readonly later = computed(() => this.timeline[this.active() - 1]);
  protected readonly earlier = computed(() => this.timeline[this.active() + 1]);

  protected step(by: -1 | 1, event?: Event): void {
    const next = this.active() + by;
    if (next < 0 || next >= this.timeline.length) {
      return;
    }
    // The arrow keys turn the wheel and leave the page where it is.
    event?.preventDefault();
    this.direction.set(by);
    this.active.set(next);
  }
}
