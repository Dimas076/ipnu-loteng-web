"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "@/lib/axios";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Calendar as CalendarIcon, MapPin, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AgendaPage() {
  const router = useRouter();
  const [agendas, setAgendas] = useState<any[]>([]);
  const [galleries, setGalleries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Semua");

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);
  
  const calendarDays = [];
  
  for (let i = 0; i < firstDay; i++) {
    const d = daysInPrevMonth - firstDay + i + 1;
    calendarDays.push({
      day: d, month: month - 1, year: month === 0 ? year - 1 : year, isPrev: true, isNext: false,
      date: new Date(month === 0 ? year - 1 : year, month - 1, d)
    });
  }
  
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({
      day: i, month, year, isPrev: false, isNext: false,
      date: new Date(year, month, i)
    });
  }
  
  const remainingSlots = (7 - (calendarDays.length % 7)) % 7;
  for (let i = 1; i <= remainingSlots; i++) {
    calendarDays.push({
      day: i, month: month + 1, year: month === 11 ? year + 1 : year, isPrev: false, isNext: true,
      date: new Date(month === 11 ? year + 1 : year, month + 1, i)
    });
  }

  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
  };

  const daysWithEvents = calendarDays.map(calDay => {
    const eventsOnDay = agendas.filter(agenda => agenda.date && isSameDay(calDay.date, new Date(agenda.date)));
    const hasEvent = eventsOnDay.length > 0;
    const isToday = isSameDay(calDay.date, new Date());
    const isSelected = selectedDate ? isSameDay(calDay.date, selectedDate) : isToday;
    return { ...calDay, hasEvent, isActive: isSelected, isToday };
  });

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [agendaRes, galleryRes] = await Promise.all([
          axios.get("/api/agenda"),
          axios.get("/api/galeri?limit=3")
        ]);
        setAgendas(agendaRes.data.data || []);
        setGalleries(galleryRes.data.data || []);
      } catch (error) {
        console.error("Gagal memuat agenda kegiatan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    "Semua", 
    ...Array.from(new Set(agendas.map(a => a.category).filter(c => c && c.toLowerCase() !== 'semua')))
  ];

  const filteredAgendas = agendas.filter(agenda => {
    if (activeCategory === "Semua") return true;
    return (agenda.category || "Semua") === activeCategory;
  });

  const featuredEvent = filteredAgendas.length > 0 ? filteredAgendas[0] : null;
  const regularEvents = filteredAgendas.length > 1 ? filteredAgendas.slice(1) : [];

  const getCategoryClass = (category: string) => {
    switch(category?.toLowerCase()) {
      case 'kaderisasi': 
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'pelatihan': 
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case 'rapat': 
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'sosial': 
        return 'bg-rose-50 text-rose-800 border-rose-200';
      default: 
        return 'bg-surface-container text-foreground border-border';
    }
  };

  return (
    <MainLayout>
      <div className="bg-background relative overflow-hidden py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center max-w-3xl">
          <p className="text-xs sm:text-sm font-bold text-primary tracking-wider uppercase mb-2">
            PC IPNU Lombok Tengah
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
            Agenda Kegiatan
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Jadwal kegiatan kaderisasi, kajian keislaman, pelatihan, dan pertemuan organisasi di seluruh tingkatan PC IPNU Lombok Tengah.
          </p>
        </div>
      </div>

      <div className="bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <CalendarIcon className="w-5 h-5 text-primary" />
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Daftar Kegiatan</h2>
                </div>

                {loading ? (
                  <div className="flex flex-col gap-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-card border border-border/70 rounded-xl p-5 flex flex-col sm:flex-row gap-4">
                        <Skeleton className="w-full sm:w-44 h-32 rounded-lg shrink-0" />
                        <div className="flex-1 space-y-3">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-6 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                          <Skeleton className="h-10 w-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : agendas.length === 0 ? (
                  <div className="text-center py-14 sm:py-16 bg-card rounded-xl border border-border p-6">
                    <CalendarIcon className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-foreground">Belum Ada Agenda Terjadwal</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                      Belum ada agenda kegiatan yang dijadwalkan dalam waktu dekat. Informasi kegiatan terbaru akan segera diperbarui.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    
                    {featuredEvent && (
                      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden flex flex-col md:flex-row hover:border-primary/40 transition-colors">
                        <div className="w-full md:w-5/12 relative aspect-[16/10] md:aspect-auto min-h-[220px] bg-muted">
                          <img 
                            src={featuredEvent.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop"} 
                            alt={featuredEvent.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3 text-white rounded-lg px-2.5 py-1.5 flex flex-col items-center justify-center shadow-md min-w-12 bg-primary">
                            <span className="text-[10px] font-bold uppercase tracking-wider leading-none mb-1">
                              {new Date(featuredEvent.date).toLocaleDateString('id-ID', { month: 'short' }).replace('.', '')}
                            </span>
                            <span className="text-lg font-black leading-none">
                              {new Date(featuredEvent.date).getDate()}
                            </span>
                          </div>
                        </div>

                        <div className="w-full md:w-7/12 p-5 sm:p-6 flex flex-col">
                          <div className="flex items-center gap-2 mb-3">
                            <span className={`px-2.5 py-0.5 rounded text-xs font-semibold border ${getCategoryClass(featuredEvent.category)}`}>
                              {featuredEvent.category || 'Umum'}
                            </span>
                            <div className="flex items-center text-xs text-muted-foreground font-medium">
                              <Clock className="w-3.5 h-3.5 mr-1" />
                              {new Date(featuredEvent.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                              {featuredEvent.endDate ? ` - ${new Date(featuredEvent.endDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : ' - Selesai'} WITA
                            </div>
                          </div>

                          <h3 className="text-base sm:text-xl font-bold text-foreground mb-2 line-clamp-2 leading-snug">
                            {featuredEvent.title}
                          </h3>

                          <p className="text-muted-foreground text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed">
                            {featuredEvent.description || "Tidak ada deskripsi rinci untuk kegiatan ini."}
                          </p>

                          <div className="flex items-start text-xs sm:text-sm text-muted-foreground mb-5 mt-auto">
                            <MapPin className="w-4 h-4 mr-1.5 text-primary shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{featuredEvent.location || "Lokasi belum ditentukan"}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/50">
                            <Button 
                              className="w-full text-white font-semibold rounded-lg h-11 text-xs sm:text-sm"
                              disabled={featuredEvent.status !== 'open'}
                              asChild={featuredEvent.status === 'open'}
                            >
                              {featuredEvent.status === 'open' ? (
                                <Link href={`/agenda/${featuredEvent.id}/daftar`}>Daftar Sekarang</Link>
                              ) : (
                                <span>{featuredEvent.status === 'closed' ? 'Pendaftaran Ditutup' : 'Telah Selesai'}</span>
                              )}
                            </Button>
                            <Button variant="outline" className="w-full border-border font-semibold rounded-lg h-11 text-xs sm:text-sm" asChild>
                              <Link href={`/agenda/${featuredEvent.id}`}>
                                Rincian Kegiatan
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    {regularEvents.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        {regularEvents.map((agenda) => (
                          <div key={agenda.id} className="bg-card rounded-xl border border-border p-5 flex flex-col hover:border-primary/40 transition-colors shadow-sm">
                            <div className="flex items-start justify-between mb-4">
                              <div className="bg-surface-container border border-border rounded-lg px-2.5 py-1.5 flex flex-col items-center justify-center min-w-12">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground leading-none mb-1">
                                  {new Date(agenda.date).toLocaleDateString('id-ID', { month: 'short' }).replace('.', '')}
                                </span>
                                <span className="text-lg font-black leading-none text-primary">
                                  {new Date(agenda.date).getDate()}
                                </span>
                              </div>
                              
                              <span className={`px-2.5 py-0.5 rounded text-xs font-semibold border ${getCategoryClass(agenda.category)}`}>
                                {agenda.category || 'Umum'}
                              </span>
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-foreground mb-3 line-clamp-2 leading-snug">
                              {agenda.title}
                            </h3>
                            
                            <div className="mt-auto space-y-1.5 mb-4 text-xs text-muted-foreground">
                              <div className="flex items-center">
                                <Clock className="w-3.5 h-3.5 mr-1.5 text-primary shrink-0" />
                                {new Date(agenda.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
                              </div>
                              <div className="flex items-start">
                                <MapPin className="w-3.5 h-3.5 mr-1.5 text-primary shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{agenda.location || "Lokasi belum ditentukan"}</span>
                              </div>
                            </div>
                            
                            <Button variant="outline" className="w-full h-10 rounded-lg text-xs font-semibold border-border" asChild>
                              <Link href={`/agenda/${agenda.id}`}>
                                Rincian Agenda
                              </Link>
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                )}
              </section>

              {galleries.length > 0 && (
                <section className="pt-6 border-t border-border/60">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base sm:text-lg font-bold text-foreground">Dokumentasi Terkait</h2>
                    <Link href="/galeri" className="text-xs font-semibold text-primary hover:underline">
                      Lihat Semua Foto
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    {galleries.slice(0, 3).map((doc) => (
                      <div key={doc.id} className="flex flex-col gap-1.5">
                        <div className="relative aspect-video overflow-hidden bg-muted rounded-lg border border-border">
                          <img 
                            src={doc.image} 
                            alt={doc.title} 
                            className="absolute inset-0 w-full h-full object-cover" 
                          />
                        </div>
                        <p className="text-xs font-semibold text-foreground line-clamp-1">{doc.title}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              
              <div className="bg-card rounded-xl border border-border p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">Kalender</h3>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={prevMonth} 
                      className="w-8 h-8 rounded-md flex items-center justify-center text-foreground hover:bg-surface-container border border-border"
                      aria-label="Bulan sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-semibold text-foreground min-w-28 text-center">
                      {monthNames[month]} {year}
                    </span>
                    <button 
                      onClick={nextMonth} 
                      className="w-8 h-8 rounded-md flex items-center justify-center text-foreground hover:bg-surface-container border border-border"
                      aria-label="Bulan berikutnya"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div 
                  className="grid gap-1 text-center mb-2" 
                  style={{ gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' }}
                >
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
                    <div key={day} className="text-xs font-bold text-muted-foreground py-1">{day}</div>
                  ))}
                </div>
                
                <div 
                  className="grid gap-1 text-center"
                  style={{ gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' }}
                >
                  {daysWithEvents.map((cal, i) => (
                    <div key={i} className="aspect-square w-full flex items-center justify-center">
                      {(cal.isPrev || cal.isNext) ? (
                        <span className="text-xs text-muted-foreground/35 font-medium">
                          {cal.day}
                        </span>
                      ) : (
                        <button 
                          onClick={() => setSelectedDate(cal.date)}
                          className={`w-full h-full rounded-md flex flex-col items-center justify-center text-xs transition-colors cursor-pointer ${
                            cal.isActive 
                              ? 'bg-primary text-white shadow-sm font-bold' 
                              : 'hover:bg-surface-container text-foreground font-normal'
                          } ${cal.isToday && !cal.isActive ? 'border border-primary text-primary font-semibold' : ''}`}
                        >
                          <span>{cal.day}</span>
                          {cal.hasEvent && (
                            <span className={`w-1 h-1 rounded-full mt-0.5 ${cal.isActive ? 'bg-white' : 'bg-primary'}`}></span>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {selectedDate ? (
                  <div className="mt-5 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground font-semibold mb-2.5">
                      {selectedDate.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <div className="space-y-2">
                      {agendas.filter(agenda => agenda.date && isSameDay(new Date(agenda.date), selectedDate)).length > 0 ? (
                        agendas.filter(agenda => agenda.date && isSameDay(new Date(agenda.date), selectedDate)).map(agenda => (
                          <Link href={`/agenda/${agenda.id}`} key={agenda.id} className="block pl-3 border-l-2 border-primary hover:bg-surface-container py-1.5 transition-colors rounded-r-md">
                            <p className="text-xs sm:text-sm font-bold text-foreground leading-tight mb-1">{agenda.title}</p>
                            <p className="text-[11px] text-muted-foreground flex items-center">
                              <Clock className="w-3 h-3 mr-1" /> 
                              {new Date(agenda.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
                            </p>
                          </Link>
                        ))
                      ) : (
                        <p className="text-xs text-muted-foreground">Tidak ada kegiatan pada tanggal ini.</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 pt-3 border-t border-border flex items-center gap-2 text-xs text-muted-foreground font-medium">
                    <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
                    <span>Tanggal dengan agenda kegiatan</span>
                  </div>
                )}
              </div>

              <div className="bg-card rounded-xl border border-border p-5 sm:p-6 shadow-sm">
                <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider">
                  Kategori Agenda
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat: any) => (
                    <button 
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                        activeCategory === cat 
                          ? 'border-primary text-white bg-primary' 
                          : 'border-border text-foreground hover:bg-surface-container'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
