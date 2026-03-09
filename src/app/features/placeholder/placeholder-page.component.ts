import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder-page',
  imports: [RouterLink],
  templateUrl: './placeholder-page.component.html',
  styleUrl: './placeholder-page.component.scss'
})
export class PlaceholderPageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly title = computed(() => this.route.snapshot.data['title'] as string);
  protected readonly eyebrow = computed(() => this.route.snapshot.data['eyebrow'] as string);
  protected readonly description = computed(() => this.route.snapshot.data['description'] as string);
  protected readonly cta = computed(() => this.route.snapshot.data['cta'] as string);
}
