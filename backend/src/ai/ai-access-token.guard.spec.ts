import {
  ExecutionContext,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { AiAccessTokenGuard } from './ai-access-token.guard';

function contextDenganHeader(authorization?: string): ExecutionContext {
  const request = {
    headers: authorization ? { authorization } : {},
  } as Request;

  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as ExecutionContext;
}

describe('AiAccessTokenGuard', () => {
  it('allows the configured bearer token', () => {
    const guard = new AiAccessTokenGuard(
      new ConfigService({ AI_ACCESS_TOKEN: 'session-test-token' }),
    );

    expect(
      guard.canActivate(contextDenganHeader('Bearer session-test-token')),
    ).toBe(true);
  });

  it.each([undefined, 'session-test-token', 'Bearer wrong-token'])(
    'rejects a missing or invalid bearer token',
    (authorization) => {
      const guard = new AiAccessTokenGuard(
        new ConfigService({ AI_ACCESS_TOKEN: 'session-test-token' }),
      );

      expect(() => guard.canActivate(contextDenganHeader(authorization))).toThrow(
        UnauthorizedException,
      );
    },
  );

  it('reports missing server configuration explicitly', () => {
    const guard = new AiAccessTokenGuard(new ConfigService({}));

    expect(() => guard.canActivate(contextDenganHeader())).toThrow(
      ServiceUnavailableException,
    );
  });
});
