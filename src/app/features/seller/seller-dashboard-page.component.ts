import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type SellerStat = {
  label: string;
  value: string;
  trend: string;
};

type SellerLead = {
  title: string;
  count: string;
  detail: string;
};

type SellerListing = {
  name: string;
  city: string;
  price: string;
  image: string;
  status: string;
};

type SellerAppointment = {
  time: string;
  client: string;
  listing: string;
};

@Component({
  selector: 'app-seller-dashboard-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './seller-dashboard-page.component.html',
  styleUrl: './seller-dashboard-page.component.scss'
})
export class SellerDashboardPageComponent {
  protected readonly stats: SellerStat[] = [
    { label: 'Active listings', value: '12', trend: '+2 this week' },
    { label: 'New inquiries', value: '46', trend: '+18% vs last week' },
    { label: 'Tours scheduled', value: '8', trend: 'Next 7 days' },
    { label: 'Average response', value: '3h', trend: 'Target 6h' }
  ];

  protected readonly pipeline: SellerLead[] = [
    { title: 'New leads', count: '18', detail: 'Awaiting first contact' },
    { title: 'Qualified', count: '9', detail: 'Budget confirmed' },
    { title: 'Tours', count: '6', detail: 'Visit dates locked' },
    { title: 'Offers', count: '3', detail: 'Negotiation in progress' }
  ];

  protected readonly listings: SellerListing[] = [
    {
      name: 'Canal-front signature villa',
      city: 'Lahore',
      price: 'PKR 52M',
      status: 'Verified',
      image:
        'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Skyline rental penthouse',
      city: 'Karachi',
      price: 'PKR 45M',
      status: 'Pending offer',
      image:
        'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Investor-ready corner plot',
      city: 'Rawalpindi',
      price: 'PKR 23.5M',
      status: 'Tour ready',
      image:
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  protected readonly appointments: SellerAppointment[] = [
    { time: '10:30 AM', client: 'R. Malik', listing: 'Canal-front signature villa' },
    { time: '02:00 PM', client: 'A. Hussain', listing: 'Skyline rental penthouse' },
    { time: '05:15 PM', client: 'S. Qureshi', listing: 'Investor-ready corner plot' }
  ];
}
