import { StaticPortfolioRepository } from '@/src/infrastructure/repositories/StaticPortfolioRepository';
import { GetPortfolioDataUseCase } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import { buildLlmsTxt } from '@/src/presentation/seo/buildLlmsTxt';

export const dynamic = 'force-static';

export function GET() {
  const data = new GetPortfolioDataUseCase(new StaticPortfolioRepository()).execute();

  return new Response(buildLlmsTxt(data), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
