import { NextResponse } from 'next/server';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tickers = searchParams.get('tickers')?.split(',');

  if (!tickers || tickers.length === 0) {
    return NextResponse.json({ error: 'No tickers provided' }, { status: 400 });
  }

  const stockData: { [key: string]: any } = {};
  for (const ticker of tickers) {
    try {
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
      const chart = await yahooFinance.chart(ticker, {
        period1: oneMonthAgo.toISOString().split('T')[0], // YYYY-MM-DD
      });
      stockData[ticker] = chart.quotes.map((q) => q.close);
    } catch (error) {
      stockData[ticker] = { error: `Failed to fetch data for ${ticker}` };
    }
  }

  return NextResponse.json(stockData);
}
