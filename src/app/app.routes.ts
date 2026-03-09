import { Routes } from '@angular/router';
import { HomePageComponent } from './features/home/home-page.component';
import { PlaceholderPageComponent } from './features/placeholder/placeholder-page.component';
import { ExplorePageComponent } from './features/explore/explore-page.component';
import { RequestDetailPageComponent } from './features/request-detail/request-detail-page.component';
import { ProjectsPageComponent } from './features/projects/projects-page.component';
import { InsightsPageComponent } from './features/insights/insights-page.component';
import { InsightDetailPageComponent } from './features/insight-detail/insight-detail-page.component';
import { PortalPageComponent } from './features/portal/portal-page.component';
import { SignInPageComponent } from './features/sign-in/sign-in-page.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { AdminDashboardPageComponent } from './features/admin/admin-dashboard-page.component';
import { SellerDashboardPageComponent } from './features/seller/seller-dashboard-page.component';
import { AppShellComponent } from './layout/app-shell.component';

export const routes: Routes = [
  {
    path: 'admin',
    component: AdminDashboardPageComponent,
    title: 'Admin Dashboard | Noshahi Homes'
  },
  {
    path: 'seller',
    component: SellerDashboardPageComponent,
    title: 'Seller Dashboard | Noshahi Homes'
  },
  {
    path: '',
    component: AppShellComponent,
    children: [
      {
        path: '',
        component: HomePageComponent,
        title: 'Noshahi Homes | Premium Real Estate Platform'
      },
      {
        path: 'explore',
        component: ExplorePageComponent,
        title: 'Explore Cities | Noshahi Homes',
        data: {
          title: 'Explore Cities | Noshahi Homes'
        }
      },
      {
        path: 'projects',
        component: ProjectsPageComponent,
        title: 'Projects | Noshahi Homes',
        data: {
          title: 'Projects | Noshahi Homes'
        }
      },
      {
        path: 'insights/:id',
        component: InsightDetailPageComponent,
        title: 'Read Brief | Noshahi Homes'
      },
      {
        path: 'insights',
        component: InsightsPageComponent,
        title: 'Insights | Noshahi Homes',
        data: {
          title: 'Insights | Noshahi Homes'
        }
      },
      {
        path: 'sign-in',
        component: SignInPageComponent,
        title: 'Sign In | Noshahi Homes'
      },
      {
        path: 'dashboard',
        component: DashboardPageComponent,
        title: 'Dashboard | Noshahi Homes'
      },
      {
        path: 'portal',
        component: PortalPageComponent,
        title: 'Portal | Noshahi Homes',
        data: {
          title: 'Portal and dashboards are planned as separate protected areas.',
          eyebrow: 'Portal',
          description:
            'The next phase will split buyer, agent, and admin surfaces into guarded routes with proper state and shared UI components.',
          cta: 'Back to homepage'
        }
      },
      {
        path: 'request/:id',
        component: RequestDetailPageComponent,
        title: 'Request Details | Noshahi Homes'
      },
      {
        path: '**',
        redirectTo: ''
      }
    ]
  }
];
