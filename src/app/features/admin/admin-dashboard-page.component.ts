import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type AdminStat = {
  label: string;
  value: string;
  trend: string;
  tone: 'up' | 'down' | 'steady';
};

type AdminTask = {
  title: string;
  detail: string;
  status: string;
  owner: string;
};

type AdminApproval = {
  name: string;
  city: string;
  project: string;
  value: string;
  status: string;
};

type AdminActivity = {
  time: string;
  label: string;
  detail: string;
};

@Component({
  selector: 'app-admin-dashboard-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard-page.component.html',
  styleUrl: './admin-dashboard-page.component.scss'
})
export class AdminDashboardPageComponent {
  protected readonly stats: AdminStat[] = [
    { label: 'Pending approvals', value: '18', trend: '+6 since Monday', tone: 'up' },
    { label: 'Verification SLA', value: '22h', trend: '2h faster than target', tone: 'steady' },
    { label: 'Listings audited', value: '264', trend: '+14 this week', tone: 'down' },
    { label: 'Compliance risk', value: 'Low', trend: '0 escalations', tone: 'up' }
  ];

  protected readonly tasks: AdminTask[] = [
    {
      title: 'Verify DHA Phase 5 files',
      detail: 'Awaiting ownership transfer documents for 6 plots.',
      status: 'In review',
      owner: 'Compliance'
    },
    {
      title: 'Approve Islamabad F-11 launch pack',
      detail: 'Architectural drawings and legal affidavits ready.',
      status: 'Needs sign-off',
      owner: 'Launch Desk'
    },
    {
      title: 'Refresh Karachi rental comps',
      detail: 'Update weekly pricing benchmarks for agents.',
      status: 'Scheduled',
      owner: 'Market Desk'
    }
  ];

  protected readonly approvals: AdminApproval[] = [
    {
      name: 'Corner villa allocation',
      city: 'Lahore',
      project: 'Canal Crest',
      value: 'PKR 52M',
      status: 'Ready'
    },
    {
      name: 'Commercial penthouse',
      city: 'Karachi',
      project: 'Skyline Heights',
      value: 'PKR 45M',
      status: 'Pending docs'
    },
    {
      name: 'Investor plot bundle',
      city: 'Rawalpindi',
      project: 'Bahria Prime',
      value: 'PKR 23.5M',
      status: 'Review'
    }
  ];

  protected readonly activity: AdminActivity[] = [
    {
      time: '09:15',
      label: 'Escrow verified',
      detail: 'Canal Crest villa booking moved to approved.'
    },
    {
      time: '11:30',
      label: 'Agent SLA updated',
      detail: 'DHA rental responses now tracked every 2h.'
    },
    {
      time: '14:05',
      label: 'New legal pack',
      detail: 'Skyline Heights documentation uploaded.'
    }
  ];
}
