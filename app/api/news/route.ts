import { NextResponse } from 'next/server';
import NewsAPI from 'newsapi';

const newsapi = new NewsAPI(process.env.NEWS_API_KEY || '');

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tickers = searchParams.get('tickers')?.split(',');

  if (!tickers || tickers.length === 0) {
    return NextResponse.json({ error: 'No tickers provided' }, { status: 400 });
  }

  const newsData: { [key: string]: any } = {};
  for (const ticker of tickers) {
    try {
      const response = await newsapi.v2.everything({
        q: ticker,
        language: 'en',
        sortBy: 'relevancy',
        pageSize: 5,
      });
      newsData[ticker] = response.articles.map((article) => ({
        title: article.title,
        url: article.url,
      }));
    } catch (error) {
      newsData[ticker] = { error: `Failed to fetch news for ${ticker}` };
    }
  }

  return NextResponse.json(newsData);
}
