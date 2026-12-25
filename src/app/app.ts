import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { site } from './content/site';
import { Icon } from './ui/icon';

/** The page shell: the top bar, the routed page and the footer. */
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  styleUrl: './app.css',
  template: `
    <header class="bar">
      <div class="wrap bar-inner">
        <a class="wordmark" routerLink="/" (click)="menuOpen.set(false)">{{ site.wordmark }}</a>

        <button
          class="menu-toggle"
          type="button"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-nav"
          aria-label="Menu"
          (click)="menuOpen.set(!menuOpen())"
        >
          <app-icon [name]="menuOpen() ? 'close' : 'menu'" [size]="20" />
        </button>

        <nav id="site-nav" class="nav" [class.nav--open]="menuOpen()" aria-label="Main">
          <ul>
            @for (item of site.nav; track item.path) {
              <li>
                <a
                  class="nav-link"
                  [routerLink]="item.path"
                  routerLinkActive="nav-link--active"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: item.path === '/' }"
                  (click)="menuOpen.set(false)"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
          <a class="btn btn--sm btn--primary" [href]="site.cvPath" download>
            <app-icon name="download" />
            {{ site.cvLabel }}
          </a>
        </nav>
      </div>
    </header>

    <main>
      <router-outlet />
    </main>

    <footer class="footer">
      <div class="wrap footer-inner">
        <p>© {{ year }} {{ site.name }}</p>
        <ul class="footer-links">
          <li>
            <a [href]="'mailto:' + site.email"><app-icon name="mail" /> {{ site.email }}</a>
          </li>
          <li>
            <a [href]="site.linkedIn" target="_blank" rel="noopener"
              ><app-icon name="linkedin" /> LinkedIn</a
            >
          </li>
          <li>
            <a [href]="site.github" target="_blank" rel="noopener"
              ><app-icon name="github" /> GitHub</a
            >
          </li>
        </ul>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly site = site;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
}
