import { Module } from '@nestjs/common';

import { DashboardController } from '../dashboard/dashboard.controller';
import { DashboardService } from '../dashboard/dashboard.service';

import { GoogleAnalyticsModule } from '../google-analytics/google-analytics.module';

@Module({
  imports: [GoogleAnalyticsModule],

  controllers: [DashboardController],

  providers: [DashboardService],
})
export class DashboardModule {}