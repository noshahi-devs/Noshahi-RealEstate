import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

type ExploreStat = {
  value: string;
  label: string;
  detail: string;
};

type ExploreTheme = {
  icon: string;
  title: string;
  detail: string;
};

type NeighborhoodSpotlight = {
  name: string;
  city: string;
  tag: string;
  price: string;
  growth: string;
  image: string;
};

@Component({
  selector: 'app-explore-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './explore-page.component.html',
  styleUrl: './explore-page.component.scss'
})
export class ExplorePageComponent {
  private readonly siteData = inject(SiteDataService);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly exploreStats: ExploreStat[] = [
    { value: '97%', label: 'Verification score', detail: 'Listings pass title checks and legal screening.' },
    { value: '48h', label: 'Shortlist delivery', detail: 'Tailored options delivered within two days.' },
    { value: '4.8/5', label: 'Client satisfaction', detail: 'Rated by homeowners and investors.' }
  ];

  protected readonly themes: ExploreTheme[] = [
    { icon: 'fa-solid fa-house', title: 'Luxury Villas', detail: 'Family residences with premium finishes and privacy.' },
    { icon: 'fa-solid fa-building', title: 'High-Yield Apartments', detail: 'Rental-ready inventory with strong cash flow.' },
    { icon: 'fa-solid fa-shop', title: 'Commercial Hubs', detail: 'Retail and office assets in high-footfall zones.' },
    { icon: 'fa-solid fa-landmark', title: 'Land Investments', detail: 'Growth corridors with long-term appreciation.' }
  ];

  protected readonly neighborhoods: NeighborhoodSpotlight[] = [
    {
      name: 'DHA Phase 6',
      city: 'Lahore',
      tag: 'Family estate',
      price: 'PKR 3.6 Crore avg',
      growth: '+12% YoY',
      image: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Clifton Block 8',
      city: 'Karachi',
      tag: 'Seaside luxury',
      price: 'PKR 420k avg rent',
      growth: '+9% YoY',
      image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'F-11 Sector',
      city: 'Islamabad',
      tag: 'Executive zone',
      price: 'PKR 5.1 Crore avg',
      growth: '+11% YoY',
      image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Bahria Town',
      city: 'Rawalpindi',
      tag: 'Investor favorite',
      price: 'PKR 2.2 Crore avg',
      growth: '+14% YoY',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  protected readonly cityOptions = this.siteData.distinctCities;
  protected readonly typeOptions = this.siteData.propertyTypes;
  protected readonly intentOptions = ['All intents', 'Buy', 'Rent'];
  protected readonly featuredListings = this.siteData.featuredListings;
  protected readonly cities = this.siteData.citySpotlights;
  protected readonly insights = this.siteData.insights.slice(0, 2);

  protected readonly selectedCity = signal('All cities');
  protected readonly selectedArea = signal('');
  protected readonly selectedType = signal('All types');
  protected readonly selectedIntent = signal('All intents');
  protected readonly maxBudget = signal<number | null>(null);
  protected readonly showMap = signal(false);

  protected readonly filteredListings = computed(() => {
    const city = this.selectedCity();
    const area = this.selectedArea().trim().toLowerCase();
    const type = this.selectedType();
    const intent = this.selectedIntent();
    const max = this.maxBudget();

    return this.featuredListings.filter((listing) => {
      const cityMatch = city === 'All cities' || listing.city === city;
      const areaMatch = !area || listing.area.toLowerCase().includes(area);
      const typeMatch = type === 'All types' || listing.type === type;
      const intentMatch = intent === 'All intents' || listing.intent === intent;
      const budgetMatch = max === null || max <= 0 || listing.price <= max;
      return cityMatch && areaMatch && typeMatch && intentMatch && budgetMatch;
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

  protected updateIntent(value: string): void {
    this.selectedIntent.set(value);
  }

  protected updateBudget(value: string | number | null): void {
    const parsed = Number(value);
    this.maxBudget.set(Number.isFinite(parsed) && parsed > 0 ? parsed : null);
  }

  protected openMap(): void {
    if (this.selectedCity() !== 'All cities') {
      this.showMap.set(true);
    }
  }

  protected closeMap(): void {
    this.showMap.set(false);
  }

  protected formatPrice(price: number): string {
    return `PKR ${new Intl.NumberFormat('en-PK').format(price)}`;
  }
}
