import { Module } from '@nestjs/common';
import { AppController } from './controllers/example.controller';
import { AppService } from './services/example.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
