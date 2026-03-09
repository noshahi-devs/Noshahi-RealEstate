import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';

type ProjectHighlight = {
  icon: string;
  title: string;
  detail: string;
};

type ProjectTimeline = {
  step: string;
  title: string;
  detail: string;
};

type ProjectStat = {
  value: string;
  label: string;
  detail: string;
};

@Component({
  selector: 'app-projects-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.scss'
})
export class ProjectsPageComponent {
  private readonly siteData = inject(SiteDataService);

  protected readonly projects = this.siteData.curatedProjects;
  protected readonly cities = this.siteData.citySpotlights;

  protected readonly stats: ProjectStat[] = [
    { value: '3', label: 'Launches live', detail: 'Premium residential and mixed-use inventory.' },
    { value: '1.2k+', label: 'Units planned', detail: 'Across high-demand investment corridors.' },
    { value: 'Q3 2026', label: 'Next handover', detail: 'Early buyer allocations now open.' }
  ];

  protected readonly highlights: ProjectHighlight[] = [
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Verified Developers',
      detail: 'We only showcase projects with verified documentation and transparent timelines.'
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Growth Intelligence',
      detail: 'Live market signals that guide entry timing and rental positioning.'
    },
    {
      icon: 'fa-solid fa-people-group',
      title: 'Private Launch Access',
      detail: 'Early inventory access, installment plans, and curated plot locations.'
    },
    {
      icon: 'fa-solid fa-key',
      title: 'Handover Support',
      detail: 'Documentation, transfer, and post-handover coordination handled for you.'
    }
  ];

  protected readonly timeline: ProjectTimeline[] = [
    {
      step: '01',
      title: 'Discovery Call',
      detail: 'Align your budget, preferred city, and delivery timeline with a senior advisor.'
    },
    {
      step: '02',
      title: 'Shortlist &amp; Tour',
      detail: 'Receive a curated shortlist with developer meetings or on-site walkthroughs.'
    },
    {
      step: '03',
      title: 'Allocation &amp; Booking',
      detail: 'Secure priority units and lock installment terms with transparent documentation.'
    },
    {
      step: '04',
      title: 'Construction Updates',
      detail: 'We monitor delivery milestones and keep you updated through completion.'
    }
  ];
}
