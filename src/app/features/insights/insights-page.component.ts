import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

type InsightStat = {
  value: string;
  label: string;
  detail: string;
};

type InsightTag = {
  label: string;
  active: boolean;
};

@Component({
  selector: 'app-insights-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './insights-page.component.html',
  styleUrl: './insights-page.component.scss'
})
export class InsightsPageComponent {
  private readonly siteData = inject(SiteDataService);

  protected readonly stats: InsightStat[] = [
    { value: '24', label: 'Market reports', detail: 'Monthly data briefs and city snapshots.' },
    { value: '18', label: 'Advisor notes', detail: 'Verified guidance for buyers and investors.' },
    { value: '6', label: 'Live categories', detail: 'From buyer signals to product strategy.' }
  ];

  protected readonly tags = signal<InsightTag[]>([
    { label: 'All', active: true },
    { label: 'Buyer Signals', active: false },
    { label: 'Product Strategy', active: false },
    { label: 'UX Direction', active: false }
  ]);

  protected readonly insights = computed(() => {
    const activeTag = this.tags().find((tag) => tag.active)?.label ?? 'All';
    if (activeTag === 'All') {
      return this.siteData.insights;
    }
    return this.siteData.insights.filter((insight) => insight.category === activeTag);
  });

  protected setTag(label: string): void {
    this.tags.update((current) =>
      current.map((tag) => ({ ...tag, active: tag.label === label }))
    );
  }
}
