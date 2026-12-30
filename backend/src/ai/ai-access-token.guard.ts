import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { timingSafeEqual } from 'node:crypto';
import type { Request } from 'express';

@Injectable()
export class AiAccessTokenGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const expectedToken = this.configService.get<string>('AI_ACCESS_TOKEN');
    if (!expectedToken?.trim()) {
      throw new ServiceUnavailableException(
        'Fitur AI belum dikonfigurasi. Isi AI_ACCESS_TOKEN di backend.',
      );
    }

    const request = context.switchToHttp().getRequest<Request>();
    const authorization = request.headers.authorization;
    const [scheme, providedToken, ...extraParts] = authorization?.split(' ') ?? [];
    if (
      scheme !== 'Bearer' ||
      !providedToken ||
      extraParts.length > 0 ||
      !this.samaDenganAman(expectedToken, providedToken)
    ) {
      throw new UnauthorizedException(
        'Token akses AI tidak valid. Periksa token sesi lalu coba lagi.',
      );
    }

    return true;
  }

  private samaDenganAman(expected: string, provided: string): boolean {
    const expectedBytes = Buffer.from(expected);
    const providedBytes = Buffer.from(provided);

    return (
      expectedBytes.length === providedBytes.length &&
      timingSafeEqual(expectedBytes, providedBytes)
    );
  }
}
