import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { generateUniqueBeritaSlug } from '@/lib/berita-slug';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    await prisma.berita.delete({ where: { id } });
    return NextResponse.json({ status: 'success', message: 'Berita berhasil dihapus.' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal menghapus berita' }, { status: 500 });
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    const post = await prisma.berita.findUnique({ where: { id } });
    if (!post) {
      return NextResponse.json({ status: 'error', message: 'Berita tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json({ status: 'success', data: post });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal mengambil berita' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    const body = await request.json();
    const { title, slug, content, status, image, category, excerpt, authorName } = body;

    const existing = await prisma.berita.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ status: 'error', message: 'Berita tidak ditemukan' }, { status: 404 });
    }

    const nextTitle = title || existing.title;
    const isLegacySlug = /^berita-\d+$/.test(existing.slug);
    const shouldUpdateSlug = Boolean(slug) || (title && title !== existing.title) || isLegacySlug;
    const nextSlug = shouldUpdateSlug
      ? await generateUniqueBeritaSlug(slug || nextTitle, id)
      : existing.slug;

    const post = await prisma.berita.update({
      where: { id },
      data: {
        title: title || undefined,
        slug: nextSlug,
        content: content || undefined,
        excerpt: excerpt !== undefined ? excerpt : undefined,
        status: status || undefined,
        image: image !== undefined ? image : undefined,
        category: category || undefined,
        authorName: authorName !== undefined ? authorName : undefined,
      }
    });

    return NextResponse.json({ status: 'success', message: 'Berita berhasil diubah.', data: post });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal mengubah berita' }, { status: 500 });
  }
}
