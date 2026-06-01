// import { Injectable } from '@nestjs/common';
// import { GoogleAnalyticsService } from '../google-analytics/google-analytics.service';

// @Injectable()
// export class DashboardService {
//   constructor(
//     private readonly gaService: GoogleAnalyticsService,
//   ) {}

//   async getOverview() {
//     const analytics =
//       await this.gaService.getOverviewMetrics();

//     return {
//       success: true,

//       data: {
//         totalSessions: analytics.sessions,
//         totalUsers: analytics.users,
//         totalPageViews: analytics.pageViews,
//         totalLeads: analytics.conversions,
//         engagementRate:
//           analytics.engagementRate,
//       },
//     };
//   }
// }

import { Injectable } from '@nestjs/common';

 import { GoogleAnalyticsService } from '../google-analytics/google-analytics.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly gaService: GoogleAnalyticsService,
  ) {}

  async getOverview() {
    const analytics =
      await this.gaService.getOverviewMetrics();

    return {
      success: true,

      data: analytics,
    };
  }
}