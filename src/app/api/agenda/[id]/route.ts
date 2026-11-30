import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    await prisma.agenda.delete({
      where: { id }
    });
    return NextResponse.json({ status: 'success', message: 'Agenda berhasil dihapus.' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal menghapus agenda' }, { status: 500 });
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    const agenda = await prisma.agenda.findUnique({
      where: { id }
    });
    
    if (!agenda) {
      return NextResponse.json({ status: 'error', message: 'Agenda tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json({ status: 'success', data: agenda });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal mengambil agenda' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    const body = await request.json();
    const { 
      title, description, category, date, endDate, location, map_link, 
      latitude, longitude, whatsapp_group_link, status, image, rundown, 
      sertifikat_form_fields,
      sertifikat_logos, sertifikat_ketua_panitia, sertifikat_sekretaris, sertifikat_ketua_pc 
    } = body;

    const agenda = await prisma.agenda.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        category,
        date: date ? new Date(date) : undefined,
        endDate: endDate ? new Date(endDate) : null,
        location,
        map_link,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        whatsapp_group_link,
        status,
        image: image !== undefined ? image : undefined,
        rundown: rundown !== undefined ? rundown : undefined,
        sertifikat_form_fields: sertifikat_form_fields !== undefined ? sertifikat_form_fields : undefined,
        sertifikat_logos: sertifikat_logos !== undefined ? sertifikat_logos : undefined,
        sertifikat_ketua_panitia: sertifikat_ketua_panitia !== undefined ? sertifikat_ketua_panitia : undefined,
        sertifikat_sekretaris: sertifikat_sekretaris !== undefined ? sertifikat_sekretaris : undefined,
        sertifikat_ketua_pc: sertifikat_ketua_pc !== undefined ? sertifikat_ketua_pc : undefined,
      }
    });

    return NextResponse.json({ status: 'success', message: 'Agenda berhasil diubah.', data: agenda });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Gagal mengubah agenda' }, { status: 500 });
  }
}
