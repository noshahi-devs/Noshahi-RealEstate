import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

@Component({
  selector: 'app-request-detail-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './request-detail-page.component.html',
  styleUrl: './request-detail-page.component.scss'
})
export class RequestDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly siteData = inject(SiteDataService);

  protected readonly listingId = signal<number>(Number(this.route.snapshot.paramMap.get('id')));
  protected readonly listing = computed(() =>
    this.siteData.featuredListings.find((item) => item.id === this.listingId())
  );

  protected readonly requestSent = signal(false);

  protected readonly relatedListings = computed(() =>
    this.siteData.featuredListings.filter((item) => item.id !== this.listingId()).slice(0, 3)
  );

  constructor() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.listingId.set(Number(params.get('id')));
    });
  }

  protected formatPrice(price: number): string {
    return `PKR ${new Intl.NumberFormat('en-PK').format(price)}`;
  }

  protected submitRequest(event: Event): void {
    event.preventDefault();
    this.requestSent.set(true);
  }
}
