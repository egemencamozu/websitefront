import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FootbarComponent } from '../../components/footbar/footbar.component';

import { routeAnimations } from '../../animations/route-animations';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FootbarComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  animations: [routeAnimations]
})
export class MainLayoutComponent {
  isTransitioning = false;

  prepareRoute(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }

  onAnimationStart(event: any) {
    this.isTransitioning = true;
  }

  onAnimationDone(event: any) {
    this.isTransitioning = false;
  }
}
