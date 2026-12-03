import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// We don't initialize createClient at the top level to prevent Next.js build errors 
// if environment variables are not available during the build phase.
function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://awgndfmjxevvjsjhmydj.supabase.co';
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  
  if (!supabaseKey) {
    throw new Error('Supabase credentials are not configured.');
  }
  
  return createClient(supabaseUrl, supabaseKey as string);
}

async function optimizeImageBufferIfNeeded(
  buffer: Buffer,
  contentType: string,
  originalFilename: string
): Promise<{ buffer: Buffer; contentType: string; filename: string }> {
  const isCompressible =
    contentType.startsWith('image/') &&
    contentType !== 'image/svg+xml' &&
    contentType !== 'image/gif';

  if (!isCompressible || buffer.length <= 280 * 1024) {
    return { buffer, contentType, filename: originalFilename };
  }

  try {
    const sharp = (await import('sharp')).default;
    const pipeline = sharp(buffer).rotate().resize({
      width: 1440,
      height: 1440,
      fit: 'inside',
      withoutEnlargement: true,
    });

    const isPng = contentType === 'image/png';
    const optimizedBuffer = isPng
      ? await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer()
      : await pipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer();

    if (optimizedBuffer.length < buffer.length) {
      const nextExt = isPng ? '.png' : '.jpg';
      const base = originalFilename.replace(/\.[^.]+$/, '') || 'image';
      return {
        buffer: optimizedBuffer,
        contentType: isPng ? 'image/png' : 'image/jpeg',
        filename: `${base}${nextExt}`,
      };
    }
  } catch {
    // Fall back to original buffer if sharp is unavailable at runtime
  }

  return { buffer, contentType, filename: originalFilename };
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'File is required.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const rawBuffer = Buffer.from(bytes);

    // Create unique filename
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '') || 'upload';
    const optimized = await optimizeImageBufferIfNeeded(
      rawBuffer,
      file.type || 'application/octet-stream',
      `${uniqueSuffix}-${originalName}`
    );

    const supabase = getSupabaseClient();
    
    // Upload file to Supabase Storage
    const { error } = await supabase
      .storage
      .from('uploads')
      .upload(optimized.filename, optimized.buffer, {
        contentType: optimized.contentType,
        upsert: false
      });

    if (error) {
      console.error('Supabase Storage Error:', error);
      return NextResponse.json(
        { error: 'Gagal mengunggah file ke server penyimpanan.' },
        { status: 500 }
      );
    }

    // Get public URL
    const { data: { publicUrl } } = supabase
      .storage
      .from('uploads')
      .getPublicUrl(optimized.filename);

    return NextResponse.json({ 
      success: true, 
      url: publicUrl,
      message: 'File uploaded successfully'
    });

  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { error: 'Error uploading file' },
      { status: 500 }
    );
  }
}
