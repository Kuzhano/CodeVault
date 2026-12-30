import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { AiService } from './../src/ai/ai.service';
import { PrismaService } from './../src/database/prisma.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const findMany = jest.fn();
  const generateSnippetDraft = jest.fn();
  const originalAiAccessToken = process.env.AI_ACCESS_TOKEN;

  beforeEach(async () => {
    process.env.AI_ACCESS_TOKEN = 'e2e-session-token';
    findMany.mockReset().mockResolvedValue([]);
    generateSnippetDraft
      .mockReset()
      .mockResolvedValue({
        judul: 'Contoh snippet',
        bahasa: 'JavaScript',
        kode: 'const value = true;',
        catatan: '',
      });
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({
        snippet: {
          findMany,
        },
      })
      .overrideProvider(AiService)
      .useValue({ generateSnippetDraft })
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/snippets (GET)', () => {
    return request(app.getHttpServer())
      .get('/snippets')
      .expect(200)
      .expect([]);
  });

  it('protects AI generation with the configured bearer token', async () => {
    await request(app.getHttpServer())
      .post('/ai/snippets/generate')
      .send({ prompt: 'Buat helper format tanggal' })
      .expect(401);
    expect(generateSnippetDraft).not.toHaveBeenCalled();
  });

  it('rejects invalid AI input before invoking the service', async () => {
    await request(app.getHttpServer())
      .post('/ai/snippets/generate')
      .set('Authorization', 'Bearer e2e-session-token')
      .send({
        prompt: 'singkat',
        extra: 'unexpected',
      })
      .expect(400);
    expect(generateSnippetDraft).not.toHaveBeenCalled();
  });

  it('returns a generated draft without saving it to the snippets database', async () => {
    const response = await request(app.getHttpServer())
      .post('/ai/snippets/generate')
      .set('Authorization', 'Bearer e2e-session-token')
      .send({ prompt: 'Buat helper format tanggal' })
      .expect(201);

    expect(response.body).toEqual({
      judul: 'Contoh snippet',
      bahasa: 'JavaScript',
      kode: 'const value = true;',
      catatan: '',
    });
    expect(generateSnippetDraft).toHaveBeenCalledWith({
      prompt: 'Buat helper format tanggal',
    });
    expect(findMany).not.toHaveBeenCalled();
  });

  afterEach(async () => {
    await app.close();
    if (originalAiAccessToken === undefined) {
      delete process.env.AI_ACCESS_TOKEN;
    } else {
      process.env.AI_ACCESS_TOKEN = originalAiAccessToken;
    }
  });
});
