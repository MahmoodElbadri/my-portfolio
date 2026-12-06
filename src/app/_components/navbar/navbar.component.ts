import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  menuOpen = signal(false);

  navigate(event: MouseEvent, sectionId: string) {
    event.preventDefault();
    this.menuOpen.set(false);
    document.getElementById(sectionId)?.scrollIntoView();
  }
}
