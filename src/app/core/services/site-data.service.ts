import { Injectable } from '@angular/core';
import { citySpotlights, curatedProjects, distinctCities, featuredListings, heroStats, insights, propertyTypes } from '../data/site.data';

@Injectable({ providedIn: 'root' })
export class SiteDataService {
  readonly heroStats = heroStats;
  readonly featuredListings = featuredListings;
  readonly curatedProjects = curatedProjects;
  readonly citySpotlights = citySpotlights;
  readonly insights = insights;
  readonly distinctCities = distinctCities;
  readonly propertyTypes = propertyTypes;
}
