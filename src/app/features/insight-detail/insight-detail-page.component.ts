import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

type InsightSection = {
  title: string;
  body: string;
};

@Component({
  selector: 'app-insight-detail-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './insight-detail-page.component.html',
  styleUrl: './insight-detail-page.component.scss'
})
export class InsightDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly siteData = inject(SiteDataService);

  protected readonly insightId = signal<number>(Number(this.route.snapshot.paramMap.get('id')));

  protected readonly insight = computed(() =>
    this.siteData.insights.find((item) => item.id === this.insightId())
  );

  protected readonly sections = computed<InsightSection[]>(() => {
    const id = this.insightId();
    if (id === 1) {
      return [
        {
          title: 'Trust triggers before the visit',
          body:
            'Premium buyers expect verification signals early. The strongest conversion happens when title checks, documentation audits, and verified inventory are visible before asking for contact details.'
        },
        {
          title: 'Signals that raise confidence',
          body:
            'Neighborhood price positioning, rental yield benchmarks, and approval status should appear alongside each listing. Buyers respond best to concise proof, not long forms.'
        },
        {
          title: 'Recommended advisor actions',
          body:
            'Share a short list with three verified options, lead with pricing clarity, and set a 24-hour follow-up cadence. Faster responses close more premium interest.'
        }
      ];
    }

    if (id === 2) {
      return [
        {
          title: 'Dashboards should surface workflow',
          body:
            'Agents need to see response SLAs, approval queues, and lead quality indicators. Static KPIs are less valuable than a clear next action.'
        },
        {
          title: 'Prioritize pipeline visibility',
          body:
            'Give agents a live view of inquiry stages, contact attempts, and booking success. Confidence rises when every lead has a clear status.'
        },
        {
          title: 'Reduce noise, increase speed',
          body:
            'Condense insight summaries into a single view and allow one-click follow ups. Every extra step costs conversions.'
        }
      ];
    }

    if (id === 3) {
      return [
        {
          title: 'City identity comes first',
          body:
            'Discovery is strongest when each city has its own market profile. Highlight absorption pace, price bands, and residential demand at the top.'
        },
        {
          title: 'Let buyers explore context',
          body:
            'City pages should feel like a briefing, not a form. Provide neighborhood highlights and starter inventory before asking for filters.'
        },
        {
          title: 'Keep the narrative tight',
          body:
            'Reduce dropdown dependency. Instead, lead with curated projects, city-level KPIs, and a path to verified listings.'
        }
      ];
    }

    return [
      {
        title: 'Market snapshot',
        body:
          'This brief outlines the latest market conditions, pricing signals, and buyer behavior patterns in Pakistan.'
      },
      {
        title: 'Advisor takeaways',
        body:
          'Use verified listings, price clarity, and rapid follow ups to build confidence with premium buyers.'
      },
      {
        title: 'Next steps',
        body:
          'Book an advisory session to align your shortlist with verified inventory and current market momentum.'
      }
    ];
  });

  protected readonly relatedInsights = computed(() =>
    this.siteData.insights.filter((item) => item.id !== this.insightId()).slice(0, 2)
  );

  constructor() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.insightId.set(Number(params.get('id')));
    });
  }
}
