import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit{
 title = 'Cafe Management System';
  showNavbar = true;
  isPublicNavbar = false;

  constructor(private router: Router, private authService: AuthService) {}
   ngOnInit() {
    // Listen to route changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateNavbarFlags(event.urlAfterRedirects);
      });

    // Initial check in case user reloads the page
    this.updateNavbarFlags(this.router.url);
  }

  private updateNavbarFlags(url: string) {
    const hideNavRoutes = ['/login', '/signup', '/forgot-password'];
    const publicNavRoutes = ['/home', '/about-page', '/'];

    const isAuthenticated = this.authService.isAuthenticated();

    // Show dashboard navbar only if authenticated and not a hidden route
    this.showNavbar = isAuthenticated && !hideNavRoutes.includes(url);

    // Show public navbar only if on a public route
    this.isPublicNavbar = !isAuthenticated && publicNavRoutes.includes(url);
  }

  logout() {
    this.authService.logout();

    // Navigate to public home page and update flags after navigation
    this.router.navigate(['/home']).then(() => {
      this.updateNavbarFlags('/home');
    });
  }
}
