import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  signal,
} from '@angular/core';
import { languageColors, projects } from '../content/projects';
import { site } from '../content/site';
import { Icon, IconName } from '../ui/icon';
import { PageHeader } from '../ui/page-header';
import { SectionHeader } from '../ui/section-header';

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
}

type LoadState = 'loading' | 'loaded' | 'error';

const ALL = 'all';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, PageHeader, SectionHeader],
  styleUrl: './projects.css',
  template: `
    <app-page-header
      [eyebrow]="projects.header.eyebrow"
      [title]="projects.header.title"
      [subtitle]="projects.header.subtitle"
    />

    <div class="section wrap">
      @if (topics().length) {
        <div class="filter" role="group" [attr.aria-label]="projects.openSource.filterLabel">
          <span class="overline">{{ projects.openSource.filterLabel }}</span>
          <button
            class="chip"
            type="button"
            [attr.aria-pressed]="activeTopic() === all"
            (click)="activeTopic.set(all)"
          >
            {{ projects.openSource.allLabel }}
          </button>
          @for (topic of topics(); track topic) {
            <button
              class="chip"
              type="button"
              [attr.aria-pressed]="activeTopic() === topic"
              (click)="activeTopic.set(topic)"
            >
              {{ topic }}
            </button>
          }
        </div>
      }

      @switch (state()) {
        @case ('loading') {
          <div class="card state" role="status">
            <span class="spinner" aria-hidden="true"></span>
            <p class="secondary">{{ projects.openSource.loading }}</p>
          </div>
        }
        @case ('error') {
          <div class="card state" role="alert">
            <p class="secondary">{{ projects.openSource.error }}</p>
            <a class="link" [href]="site.github" target="_blank" rel="noopener">
              {{ projects.openSource.errorLink }} <app-icon name="arrow-right" [size]="14" />
            </a>
          </div>
        }
        @default {
          @if (visible().length) {
            <div class="grid">
              @for (repo of visible(); track repo.html_url) {
                <article class="card card--hover project">
                  <div class="project-top">
                    <span class="icon-badge"><app-icon [name]="repoIcon(repo)" [size]="18" /></span>
                    @if (repo.language; as language) {
                      <span class="chip chip--outline">
                        <span class="dot" [style.background]="languageColor(language)"></span>
                        {{ language }}
                      </span>
                    }
                  </div>
                  <h2 class="title-m">{{ displayName(repo.name) }}</h2>
                  <p class="project-desc secondary">{{ repo.description }}</p>
                  @if (repo.topics?.length) {
                    <ul class="chips">
                      @for (topic of repo.topics!.slice(0, 5); track topic) {
                        <li class="chip">{{ topic }}</li>
                      }
                    </ul>
                  }
                  <div class="project-foot">
                    <a class="link" [href]="repo.html_url" target="_blank" rel="noopener">
                      {{ projects.openSource.cardLink }} <app-icon name="external" [size]="14" />
                    </a>
                  </div>
                </article>
              }
            </div>
          } @else {
            <div class="card state">
              <p class="secondary">
                {{
                  activeTopic() === all
                    ? projects.openSource.empty
                    : projects.openSource.emptyTopic
                }}
              </p>
            </div>
          }
        }
      }

      <div class="private">
        <app-section-header
          [label]="projects.private.label"
          [title]="projects.private.title"
          [subtitle]="projects.private.subtitle"
        />
        <div class="grid">
          @for (item of projects.private.items; track item.name) {
            <article class="card project">
              <div class="project-top">
                <span class="icon-badge"><app-icon [name]="item.icon" [size]="18" /></span>
                <span class="chip chip--outline">
                  <span class="dot" [style.background]="languageColor(item.language)"></span>
                  {{ item.language }}
                </span>
              </div>
              <h3 class="title-m">{{ item.name }}</h3>
              <p class="project-desc secondary">{{ item.description }}</p>
              <ul class="chips">
                @for (topic of item.topics; track topic) {
                  <li class="chip">{{ topic }}</li>
                }
              </ul>
              <div class="project-foot">
                <p class="caption secondary">{{ item.note }}</p>
              </div>
            </article>
          }
        </div>
      </div>

      <div class="card card--tint prompt">
        <p class="body-emphasis">{{ projects.githubPrompt.text }}</p>
        <a class="btn btn--sm btn--inverse" [href]="site.github" target="_blank" rel="noopener">
          <app-icon name="github" /> {{ projects.githubPrompt.linkLabel }}
        </a>
      </div>
    </div>
  `,
})
export class ProjectsPage {
  protected readonly projects = projects;
  protected readonly site = site;
  protected readonly all = ALL;

  protected readonly state = signal<LoadState>('loading');
  protected readonly activeTopic = signal(ALL);
  private readonly repos = signal<Repo[]>([]);

  protected readonly topics = computed(() => [
    ...new Set(this.repos().flatMap((repo) => repo.topics ?? [])),
  ]);

  protected readonly visible = computed(() => {
    const topic = this.activeTopic();
    return topic === ALL
      ? this.repos()
      : this.repos().filter((repo) => repo.topics?.includes(topic));
  });

  constructor() {
    // The list is live, so it loads in the browser and not while the page is prerendered.
    afterNextRender(() => void this.load());
  }

  private async load(): Promise<void> {
    try {
      const response = await fetch(
        `https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } },
      );
      if (!response.ok) {
        throw new Error(`GitHub answered ${response.status}`);
      }
      const repos = (await response.json()) as Repo[];
      const excluded: readonly string[] = projects.openSource.excluded;
      this.repos.set(
        repos.filter((repo) => repo.description?.trim() && !excluded.includes(repo.name)),
      );
      this.state.set('loaded');
    } catch {
      this.state.set('error');
    }
  }

  protected displayName(name: string): string {
    return name.replace(/[-_]/g, ' ');
  }

  protected languageColor(language: string): string {
    return languageColors[language] ?? '#888888';
  }

  protected repoIcon(repo: Repo): IconName {
    const topics = repo.topics ?? [];
    const has = (...names: string[]) => names.some((name) => topics.includes(name));
    if (has('bayesian', 'probabilistic')) return 'activity';
    if (has('computer-vision', 'imaging')) return 'image';
    if (has('nlp', 'text', 'rag', 'llm')) return 'message';
    if (has('gan', 'generative')) return 'layers';
    return 'code';
  }
}
