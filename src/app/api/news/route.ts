import { fetchAllNews } from '@/lib/rss';
import { NextResponse } from 'next/server';

export const revalidate = 600;

export async function GET() {
  try {
    const news = await fetchAllNews();
    return NextResponse.json({ news, fetchedAt: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
  }
}