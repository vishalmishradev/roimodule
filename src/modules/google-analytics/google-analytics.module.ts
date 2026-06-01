import { Module } from '@nestjs/common';
import { GoogleAnalyticsService } from '../google-analytics/google-analytics.service';

@Module({
  providers: [GoogleAnalyticsService],
  exports: [GoogleAnalyticsService],
})
export class GoogleAnalyticsModule {}