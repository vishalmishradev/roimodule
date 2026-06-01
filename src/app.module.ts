import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DashboardModule } from './modules/dashboard/dashboard.module';
import { GoogleAnalyticsModule } from './modules/google-analytics/google-analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DashboardModule,
    GoogleAnalyticsModule,
  ],
})
export class AppModule {}