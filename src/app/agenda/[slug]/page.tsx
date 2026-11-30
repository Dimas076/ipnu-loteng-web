"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "@/lib/axios";
import dynamic from "next/dynamic";
import { useAuth } from "@/contexts/AuthContext";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Calendar, MapPin, ArrowLeft, CheckCircle2, ChevronRight, Info, CalendarClock, Clock, ExternalLink, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const MapViewer = dynamic(() => import("@/components/MapViewer"), { ssr: false });

export default function AgendaDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  
  const [agenda, setAgenda] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgenda = async () => {
      try {
        const res = await axios.get(`/api/agenda/${slug}`);
        setAgenda(res.data.data);
      } catch (error) {
        console.error("Gagal memuat detail agenda", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchAgenda();
  }, [slug]);

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
          <div className="space-y-6">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-3/4 max-w-xl" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-6">
                <Skeleton className="w-full aspect-[16/9] rounded-xl" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              </div>
              <div className="lg:col-span-4 space-y-4">
                <div className="p-6 bg-card rounded-xl border border-border/70 space-y-4">
                  <Skeleton className="h-6 w-36" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-11 w-full rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!agenda) {
    return (
      <MainLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-foreground">Agenda tidak ditemukan</h2>
          <Link href="/agenda" className="mt-4 text-primary hover:underline">Kembali ke Daftar Agenda</Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-background min-h-screen pb-20">
        
        <section className="relative w-full py-8 md:py-12 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-12">
              
              {/* Poster (Kiri di Desktop, Atas di Mobile) */}
              <div className="w-full md:w-5/12 lg:w-4/12">
                <div className="w-full aspect-video flex items-center justify-center">
                  <img 
                    src={agenda.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000&auto=format&fit=crop"} 
                    alt={agenda.title}
                    className="w-full h-full object-cover rounded-lg shadow-md border border-outline-variant/30"
                  />
                </div>
              </div>

              {/* Text Content (Kanan di Desktop, Bawah di Mobile) */}
              <div className="w-full md:w-7/12 lg:w-8/12 flex flex-col items-start pl-0 md:pl-4">
                {/* Badge */}
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold mb-6 shadow-sm ${
                  agenda.status === 'open' ? 'bg-primary text-white' :
                  agenda.status === 'closed' ? 'bg-error text-white' :
                  'bg-surface-variant text-on-surface-variant'
                }`}>
                  <CheckCircle2 className="w-4 h-4" />
                  {agenda.status === 'open' ? 'Pendaftaran Dibuka' : agenda.status === 'closed' ? 'Pendaftaran Ditutup' : 'Selesai'}
                </div>
                
                {/* Title */}
                <h1 className="text-3xl md:text-5xl font-extrabold text-on-surface leading-tight tracking-tight mb-4">
                  {agenda.title}
                </h1>
                
                {agenda.description && (
                  <p className="text-lg text-on-surface-variant leading-relaxed font-medium">
                    {agenda.description.substring(0, 160)}{agenda.description.length > 160 ? '...' : ''}
                  </p>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Two Column Layout Content */}
        <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            
            {/* Left Column (Main Content) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Description */}
              {agenda.description && agenda.description.trim() !== "" && (
                <article className="bg-surface-container-lowest rounded-xl p-6 md:p-8 border border-outline-variant shadow-sm">
                  <h2 className="text-xl md:text-2xl font-bold text-on-surface mb-6 flex items-center gap-3 border-b border-outline-variant pb-3">
                    <Info className="w-6 h-6 text-primary" />
                    Tentang Kegiatan
                  </h2>
                  <div className="text-on-surface-variant space-y-4 leading-relaxed whitespace-pre-wrap text-base md:text-lg">
                    {agenda.description}
                  </div>
                </article>
              )}

              {/* Rundown Acara */}
              {agenda.rundown && Array.isArray(agenda.rundown) && agenda.rundown.filter((item: any) => item.time?.trim() || item.title?.trim()).length > 0 && (
                <article className="bg-surface-container-lowest rounded-xl p-6 md:p-8 border border-outline-variant shadow-sm">
                  <h2 className="text-xl md:text-2xl font-bold text-on-surface mb-6 flex items-center gap-3 border-b border-outline-variant pb-3">
                    <CalendarClock className="w-6 h-6 text-primary" />
                    Rundown Acara
                  </h2>
                  <div className="space-y-3">
                    {agenda.rundown.filter((item: any) => item.time?.trim() || item.title?.trim()).map((item: any, idx: number) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary/30 transition-colors items-center">
                        <div className="w-28 shrink-0 font-bold text-primary text-sm md:text-base">
                          {item.time}
                        </div>
                        <div className="font-semibold text-on-surface text-base md:text-lg">
                          {item.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* Fallback Jika Keduanya Kosong */}
              {(!agenda.description || agenda.description.trim() === "") && 
               (!agenda.rundown || !Array.isArray(agenda.rundown) || agenda.rundown.filter((item: any) => item.time?.trim() || item.title?.trim()).length === 0) && (
                <article className="bg-surface-container-lowest rounded-xl p-6 md:p-8 border border-outline-variant shadow-sm flex flex-col items-center justify-center text-center py-12">
                  <Info className="w-12 h-12 text-outline mb-4" />
                  <h3 className="text-lg font-bold text-on-surface mb-2">Informasi Belum Tersedia</h3>
                  <p className="text-on-surface-variant">Detail tentang kegiatan dan rundown acara belum ditambahkan oleh panitia.</p>
                </article>
              )}

            </div>

            {/* Right Column (Sidebar) */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 flex flex-col gap-8">
                {/* Event Details Card */}
                <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm">
                <h3 className="text-xl font-bold text-on-surface mb-6 border-b border-outline-variant pb-3">Detail Agenda</h3>
                
                <ul className="flex flex-col space-y-6 mb-8">
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-surface-container-low rounded-lg text-primary shrink-0">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Tanggal</p>
                      <p className="font-semibold text-on-surface">{new Date(agenda.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-surface-container-low rounded-lg text-primary shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Waktu</p>
                      <p className="font-semibold text-on-surface">
                        {new Date(agenda.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} 
                        {agenda.endDate ? ` - ${new Date(agenda.endDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : ' - Selesai'} WITA
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-surface-container-low rounded-lg text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Lokasi</p>
                      <p className="font-semibold text-on-surface">{agenda.location}</p>
                    </div>
                  </li>
                </ul>

                <div className="pt-6 border-t border-outline-variant mt-2">
                  {agenda.status === 'open' ? (
                    <>
                      <Link href={`/agenda/${slug}/daftar`} className="flex items-center justify-center w-full bg-primary hover:bg-primary-container text-white font-bold h-12 rounded-lg shadow-sm text-base transition-colors">
                        Daftar Sekarang
                      </Link>
                      <p className="text-xs text-center text-on-surface-variant mt-3 font-medium">
                        Pendaftaran akan ditutup pada {new Date(agenda.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </>
                  ) : agenda.status === 'closed' ? (
                    <>
                      <button disabled className="flex items-center justify-center w-full bg-surface-variant text-on-surface-variant font-bold h-12 rounded-lg shadow-sm text-base opacity-70 cursor-not-allowed">
                        Pendaftaran Ditutup
                      </button>
                      <p className="text-xs text-center text-on-surface-variant mt-3 font-medium">
                        Mohon maaf, pendaftaran untuk agenda ini telah ditutup.
                      </p>
                    </>
                  ) : (
                    <>
                      <button disabled className="flex items-center justify-center w-full bg-surface-variant text-on-surface-variant font-bold h-12 rounded-lg shadow-sm text-base opacity-70 cursor-not-allowed">
                        Agenda Telah Selesai
                      </button>
                      <p className="text-xs text-center text-on-surface-variant mt-3 font-medium">
                        Terima kasih atas partisipasi Anda dalam agenda ini.
                      </p>
                    </>
                  )}
                </div>

              </div>

              {/* Map Section */}
              {agenda.location && (
                <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm">
                  <h3 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Peta Lokasi
                  </h3>
                  <div className="w-full relative mt-4">
                    {agenda.latitude && agenda.longitude ? (
                      <MapViewer position={[agenda.latitude, agenda.longitude]} locationName={agenda.location || 'Lokasi Kegiatan'} />
                    ) : (
                      <div className="w-full h-48 bg-surface-container rounded-lg overflow-hidden border border-outline-variant relative">
                        <iframe 
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(agenda.location || 'Lombok Tengah')}&t=m&z=15&ie=UTF8&iwloc=&output=embed`} 
                          width="100%" 
                          height="100%" 
                          style={{ border: 0 }} 
                          allowFullScreen 
                          loading="lazy" 
                          referrerPolicy="no-referrer-when-downgrade"
                          className="absolute inset-0 w-full h-full"
                        ></iframe>
                      </div>
                    )}
                  </div>
                  <a href={agenda.map_link || `https://maps.google.com/?q=${encodeURIComponent(agenda.location)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-container mt-4 transition-colors">
                    Buka di Google Maps <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
              </div>

            </aside>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
