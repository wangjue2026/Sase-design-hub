import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// GET /api/design-guide?pageName=xxx - Get custom design guide SVG content
export async function GET(request: NextRequest) {
  try {
    const pageName = request.nextUrl.searchParams.get('pageName');
    if (!pageName) {
      return NextResponse.json({ error: 'pageName is required' }, { status: 400 });
    }

    const client = getSupabaseClient();
    const { data, error } = await client
      .from('design_guides')
      .select('svg_content, updated_at')
      .eq('page_name', pageName)
      .order('updated_at', { ascending: false })
      .limit(1);

    if (error) {
      console.error('Supabase query error:', error);
      return NextResponse.json({ error: 'Failed to query design guide' }, { status: 500 });
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ hasCustom: false });
    }

    return NextResponse.json({
      hasCustom: true,
      svgContent: data[0].svg_content,
      updatedAt: data[0].updated_at,
    });
  } catch (error) {
    console.error('Design guide GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/design-guide - Upload custom design guide SVG content
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pageName, svgContent } = body;

    if (!pageName || !svgContent) {
      return NextResponse.json({ error: 'pageName and svgContent are required' }, { status: 400 });
    }

    // Validate SVG content
    if (!svgContent.includes('<svg') || !svgContent.includes('</svg>')) {
      return NextResponse.json({ error: 'Invalid SVG content' }, { status: 400 });
    }

    // Size limit: 20MB
    if (svgContent.length > 20 * 1024 * 1024) {
      return NextResponse.json({ error: 'SVG content too large (max 20MB)' }, { status: 400 });
    }

    const client = getSupabaseClient();

    // Check if record exists
    const { data: existing } = await client
      .from('design_guides')
      .select('id')
      .eq('page_name', pageName)
      .limit(1);

    if (existing && existing.length > 0) {
      // Update existing record
      const { error: updateError } = await client
        .from('design_guides')
        .update({
          svg_content: svgContent,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing[0].id);

      if (updateError) {
        console.error('Supabase update error:', updateError);
        return NextResponse.json({ error: 'Failed to update design guide' }, { status: 500 });
      }

      return NextResponse.json({ success: true, action: 'updated' });
    } else {
      // Insert new record
      const { error: insertError } = await client
        .from('design_guides')
        .insert({
          page_name: pageName,
          svg_content: svgContent,
          updated_at: new Date().toISOString(),
        });

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        return NextResponse.json({ error: 'Failed to insert design guide' }, { status: 500 });
      }

      return NextResponse.json({ success: true, action: 'created' });
    }
  } catch (error) {
    console.error('Design guide POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
