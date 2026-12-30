import { NextRequest, NextResponse } from 'next/server';
import { getDyadCatalog } from '@/lib/dyad-sheet';

export const dynamic = 'force-dynamic';

/**
 * Strictly read-only endpoint returning normalized records from the `Dyad` tab (gid=1674239507).
 */
export async function GET(request: NextRequest) {
  const refresh = request.nextUrl.searchParams.get('refresh') === '1';
  const payload = await getDyadCatalog({ bypassCache: refresh });

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      'Cache-Control': refresh
        ? 'no-store'
        : 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
