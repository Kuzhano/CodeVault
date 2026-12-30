import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiAccessTokenGuard } from './ai-access-token.guard';
import { AiService } from './ai.service';
import { GenerateSnippetDto } from './dto/generate-snippet.dto';

@Controller('ai')
@UseGuards(AiAccessTokenGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('snippets/generate')
  generateSnippetDraft(@Body() data: GenerateSnippetDto) {
    return this.aiService.generateSnippetDraft(data);
  }
}
