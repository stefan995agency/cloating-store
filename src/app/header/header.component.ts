import { Component, EventEmitter, OnInit, OnDestroy, Output, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ProfileCardComponent } from '../profile-card/profile-card.component';
import { CartService } from '../services/cart.service';
import { SearchService } from '../services/search.service';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterLink,
    ProfileCardComponent
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() profileClick = new EventEmitter<void>();
  showProfileDropdown = false;

  searchTerm = '';
  private search$ = new Subject<string>();
  private sub = new Subscription();

  constructor(
    private renderer: Renderer2,
    public cartService: CartService,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    const link = this.renderer.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/icon?family=Material+Icons';
    this.renderer.appendChild(document.head, link);
    this.sub.add(
      this.search$.pipe(debounceTime(300), distinctUntilChanged()).subscribe(term => {
        this.searchService.setTerm(term, 'name');
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  onProfileButton() {
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  openCart() {
    this.cartService.toggleCart();
  }
  onSearchChange() {
    this.search$.next(this.searchTerm);
  }
}
