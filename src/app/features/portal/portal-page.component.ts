import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type PortalFeature = {
  icon: string;
  title: string;
  detail: string;
};

type PortalRole = {
  title: string;
  detail: string;
  cta: string;
  tone: string;
};

type PortalStat = {
  value: string;
  label: string;
  detail: string;
};

@Component({
  selector: 'app-portal-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './portal-page.component.html',
  styleUrl: './portal-page.component.scss'
})
export class PortalPageComponent {
  protected readonly stats: PortalStat[] = [
    { value: '4.8/5', label: 'Client satisfaction', detail: 'Rated by buyers and investors.' },
    { value: '12k+', label: 'Verified listings', detail: 'Updated with on-ground checks.' },
    { value: '24h', label: 'Advisor response', detail: 'Guaranteed follow-up window.' }
  ];

  protected readonly features: PortalFeature[] = [
    {
      icon: 'fa-solid fa-shield-halved',
      title: 'Verified Inventory',
      detail: 'Legal screening, documentation checks, and clean ownership verification.'
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Market Intelligence',
      detail: 'City-level pricing, yield forecasts, and investment timing indicators.'
    },
    {
      icon: 'fa-solid fa-phone-volume',
      title: 'Dedicated Advisors',
      detail: 'A senior advisor manages your shortlist and negotiation journey.'
    },
    {
      icon: 'fa-solid fa-file-circle-check',
      title: 'Closing Support',
      detail: 'Transfer documentation, handover coordination, and legal guidance.'
    }
  ];

  protected readonly roles: PortalRole[] = [
    {
      title: 'Buyer Portal',
      detail: 'Track your shortlists, schedule tours, and manage offers in one private dashboard.',
      cta: 'Start as buyer',
      tone: 'accent'
    },
    {
      title: 'Agent Workspace',
      detail: 'Respond faster, monitor approvals, and close more leads with verified listings.',
      cta: 'Start as agent',
      tone: 'dark'
    },
    {
      title: 'Admin Command',
      detail: 'Moderate listings, verify documentation, and oversee performance pipelines.',
      cta: 'Start as admin',
      tone: 'light'
    }
  ];
}
