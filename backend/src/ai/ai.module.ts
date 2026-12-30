import { Module } from '@nestjs/common';
import { AiAccessTokenGuard } from './ai-access-token.guard';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';

@Module({
  controllers: [AiController],
  providers: [AiAccessTokenGuard, AiService],
})
export class AiModule {}
