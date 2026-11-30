const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Buat Agenda Dummy
  const agenda = await prisma.agenda.create({
    data: {
      title: 'Pelatihan Desain Grafis IPNU',
      description: 'Kegiatan uji coba sistem sertifikat.',
      category: 'Pelatihan',
      date: new Date(),
      status: 'open',
      sertifikat_form_fields: [
        { id: 'q1', type: 'text', question: 'Apa kesan Anda mengikuti kegiatan ini?' },
        { id: 'q2', type: 'select', question: 'Berapa rating Anda?', options: '1,2,3,4,5' }
      ]
    }
  });

  console.log('✅ Agenda Dummy Berhasil Dibuat:', agenda.title);

  // Buat Peserta Dummy yang sudah Approved
  const peserta = await prisma.peserta.create({
    data: {
      agendaId: agenda.id,
      nama_lengkap: 'Ahmad Peserta Dummy',
      asal_pimpinan: 'PAC Pujut',
      nomor_hp: '081234567890',
      status_sertifikat: 'approved',
      has_filled_form: false
    }
  });

  console.log('✅ Peserta Dummy Berhasil Dibuat!');
  console.log('--------------------------------------------------');
  console.log('Gunakan data ini untuk tes pencarian sertifikat:');
  console.log('Nama:', peserta.nama_lengkap);
  console.log('Nomor HP:', peserta.nomor_hp);
  console.log('Status: Approved & Belum isi kuesioner');
  console.log('--------------------------------------------------');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
