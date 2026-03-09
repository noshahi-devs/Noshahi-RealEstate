import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  private readonly siteData = inject(SiteDataService);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly stats = this.siteData.heroStats;
  protected readonly projects = this.siteData.curatedProjects;
  protected readonly cities = this.siteData.citySpotlights;
  protected readonly insights = this.siteData.insights;
  protected readonly cityOptions = this.siteData.distinctCities;
  protected readonly typeOptions = this.siteData.propertyTypes;

  protected readonly selectedCity = signal('All cities');
  protected readonly selectedArea = signal('');
  protected readonly selectedType = signal('All types');
  protected readonly maxBudget = signal<number | null>(null);
  protected readonly showMap = signal(false);

  protected readonly filteredListings = computed(() => {
    const city = this.selectedCity();
    const area = this.selectedArea().trim().toLowerCase();
    const type = this.selectedType();
    const max = this.maxBudget();

    return this.siteData.featuredListings.filter((listing) => {
      const cityMatch = city === 'All cities' || listing.city === city;
      const areaMatch = !area || listing.area.toLowerCase().includes(area);
      const typeMatch = type === 'All types' || listing.type === type;
      const budgetMatch = max === null || max <= 0 || listing.price <= max;
      return cityMatch && areaMatch && typeMatch && budgetMatch;
    });
  });

  protected readonly totalVisible = computed(() => this.filteredListings().length);

  protected readonly mapSrc = computed<SafeResourceUrl | null>(() => {
    const city = this.selectedCity();
    if (!this.showMap() || city === 'All cities') {
      return null;
    }
    const area = this.selectedArea().trim();
    const query = area ? `${area}, ${city}, Pakistan` : `${city}, Pakistan`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
    );
  });

  protected updateCity(value: string): void {
    this.selectedCity.set(value);
    this.showMap.set(value !== 'All cities');
  }

  protected updateArea(value: string): void {
    this.selectedArea.set(value);
    if (this.selectedCity() !== 'All cities') {
      this.showMap.set(true);
    }
  }

  protected updateType(value: string): void {
    this.selectedType.set(value);
  }

  protected openMap(): void {
    if (this.selectedCity() !== 'All cities') {
      this.showMap.set(true);
    }
  }

  protected closeMap(): void {
    this.showMap.set(false);
  }

  protected updateBudget(value: string | number | null): void {
    const parsed = Number(value);
    this.maxBudget.set(Number.isFinite(parsed) && parsed > 0 ? parsed : null);
  }

  protected formatPrice(price: number): string {
    return `PKR ${new Intl.NumberFormat('en-PK').format(price)}`;
  }
}
