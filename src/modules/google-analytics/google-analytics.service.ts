// import { Injectable } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import { BetaAnalyticsDataClient } from '@google-analytics/data';

// @Injectable()
// export class GoogleAnalyticsService {
//   private analyticsDataClient: BetaAnalyticsDataClient;

//   constructor(
//     private readonly configService: ConfigService,
//   ) {
//     this.analyticsDataClient =
//       new BetaAnalyticsDataClient();
//   }

//   async getOverviewMetrics() {
//     const propertyId =
//       this.configService.get<string>(
//         'GA4_PROPERTY_ID',
//       );

//     const [response] =
//       await this.analyticsDataClient.runReport({
//         property: `properties/${propertyId}`,

//         dateRanges: [
//           {
//             startDate: '30daysAgo',
//             endDate: 'today',
//           },
//         ],

//         metrics: [
//           { name: 'sessions' },
//           { name: 'totalUsers' },
//           { name: 'screenPageViews' },
//           { name: 'conversions' },
//           { name: 'engagementRate' },
//         ],
//       });

//     const metrics =
//       response.rows?.[0]?.metricValues || [];

//     return {
//       sessions: Number(metrics[0]?.value || 0),
//       users: Number(metrics[1]?.value || 0),
//       pageViews: Number(metrics[2]?.value || 0),
//       conversions: Number(metrics[3]?.value || 0),
//       engagementRate: Number(metrics[4]?.value || 0),
//     };
//   }
// }

import { Injectable } from '@nestjs/common';

@Injectable()
export class GoogleAnalyticsService {
  async getOverviewMetrics() {
    return {
      totalCalls: {
        current: 120,
        previous: 95,
      },

      newReviews: {
        current: 45,
        previous: 30,
      },

      totalSessions: {
        current: 3421,
        previous: 2980,
      },

      totalLeads: {
        current: 210,
        previous: 180,
      },

      googleAdSpend: {
        current: 1200,
        previous: 1000,
      },

      ppcLeads: {
        current: 95,
        previous: 80,
      },

      cpa: {
        current: 12.6,
        previous: 14.2,
      },

      conversionRate: {
        current: 6.2,
        previous: 5.8,
      },

      facebookAdSpend: {
        current: 800,
        previous: 650,
      },

      facebookLeads: {
        current: 60,
        previous: 50,
      },

      facebookCPA: {
        current: 13.3,
        previous: 15.1,
      },
    };
  }
}