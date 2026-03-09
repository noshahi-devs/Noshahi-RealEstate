import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';

type DashboardCard = {
  title: string;
  detail: string;
};

@Component({
  selector: 'app-dashboard-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly role = signal('buyer');

  protected readonly heading = computed(() => {
    switch (this.role()) {
      case 'agent':
        return 'Agent Workspace';
      case 'admin':
        return 'Admin Command';
      default:
        return 'Buyer Dashboard';
    }
  });

  protected readonly subheading = computed(() => {
    switch (this.role()) {
      case 'agent':
        return 'Manage leads, approvals, and client follow-ups in one secure workspace.';
      case 'admin':
        return 'Moderate listings, oversee compliance, and track pipeline health.';
      default:
        return 'Track your shortlist, schedule tours, and manage offers with your advisor.';
    }
  });

  protected readonly cards = computed<DashboardCard[]>(() => {
    switch (this.role()) {
      case 'agent':
        return [
          { title: 'Priority leads', detail: '6 new buyer inquiries need a response today.' },
          { title: 'Approvals', detail: '4 listings awaiting verification checks.' },
          { title: 'Tours scheduled', detail: '3 site visits confirmed for this week.' }
        ];
      case 'admin':
        return [
          { title: 'Compliance queue', detail: '9 listings require documentation review.' },
          { title: 'Partner onboarding', detail: '2 agencies awaiting onboarding approval.' },
          { title: 'Quality score', detail: '94% listings pass verification on first review.' }
        ];
      default:
        return [
          { title: 'My shortlist', detail: '5 verified homes saved for comparison.' },
          { title: 'Advisor updates', detail: '2 new notes from your senior advisor.' },
          { title: 'Upcoming tours', detail: 'Next walkthrough scheduled in 48 hours.' }
        ];
    }
  });

  constructor() {
    this.route.queryParamMap.subscribe((params: ParamMap) => {
      const role = params.get('role');
      if (role) {
        this.role.set(role.toLowerCase());
      }
    });
  }
}
