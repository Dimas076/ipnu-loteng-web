"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Search, Award, Download, Calendar, MapPin, AlertCircle, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import axios from "@/lib/axios";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SertifikatPage() {
  const [hp, setHp] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [error, setError] = useState("");

  const [selectedPeserta, setSelectedPeserta] = useState<any | null>(null);
  const [formResponses, setFormResponses] = useState<Record<string, string>>({});
  const [submittingForm, setSubmittingForm] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hp.trim()) {
      setError("Masukkan nomor HP yang Anda gunakan saat mendaftar kegiatan.");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      const res = await axios.get(`/api/peserta/search?hp=${encodeURIComponent(hp)}`);
      setResults(res.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal mencari sertifikat. Silakan periksa kembali nomor HP Anda.");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (peserta: any) => {
    setSelectedPeserta(peserta);
    setFormResponses({});
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPeserta) return;
    
    setSubmittingForm(true);
    try {
      await axios.post(`/api/peserta/${selectedPeserta.id}/submit-form`, {
        responses: formResponses
      });
      
      setResults(prev => 
        prev ? prev.map(p => p.id === selectedPeserta.id ? { ...p, has_filled_form: true } : p) : null
      );
      setSelectedPeserta(null);
      alert("Terima kasih, evaluasi berhasil dikirim. Anda sekarang dapat mengunduh sertifikat.");
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal mengirim evaluasi. Silakan coba lagi.");
    } finally {
      setSubmittingForm(false);
    }
  };

  return (
    <MainLayout>
      <div className="bg-background relative overflow-hidden py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center max-w-2xl">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-3 text-primary">
            <Award className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-primary tracking-wider uppercase mb-1">
            Layanan Pelajar dan Kader
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
            Cek dan Unduh E-Sertifikat
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
            Masukkan nomor HP yang Anda daftarkan pada kegiatan PC IPNU Lombok Tengah untuk memverifikasi dan mengunduh sertifikat resmi.
          </p>

          <div className="w-full max-w-md bg-card p-2 rounded-xl shadow-sm border border-border">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 w-full">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-muted-foreground" />
                </div>
                <input
                  type="text"
                  placeholder="Contoh: 08123456789"
                  className="w-full h-11 pl-10 pr-3 bg-transparent border-0 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground text-sm font-medium"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                />
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="h-11 px-6 rounded-lg font-semibold bg-primary text-white hover:bg-primary/90 flex items-center justify-center shrink-0 text-sm"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  "Cari Sertifikat"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-background flex-1 py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 flex items-center gap-3 mb-6 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="font-medium">{error}</p>
            </motion.div>
          )}

          {results !== null && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-primary" />
                  Hasil Pencarian
                </h2>
                <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded text-xs font-semibold">
                  {results.length} Sertifikat Ditemukan
                </span>
              </div>

              {results.length === 0 ? (
                <div className="text-center py-12 sm:py-16 bg-card rounded-xl border border-border p-6">
                  <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">Sertifikat Tidak Ditemukan</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                    Tidak ditemukan data sertifikat untuk nomor HP <strong>{hp}</strong>. Pastikan nomor sudah sesuai atau hubungi panitia kegiatan terkait.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {results.map((peserta) => (
                    <div key={peserta.id} className="bg-card p-5 sm:p-6 rounded-xl border border-border shadow-sm hover:border-primary/40 transition-colors flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-2.5 py-0.5 bg-surface-container text-foreground rounded text-[11px] font-semibold border border-border">
                          {peserta.agenda?.category || 'Kegiatan'}
                        </span>
                        <div className="bg-primary/10 text-primary p-1.5 rounded-lg">
                          <Award className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <h3 className="text-base font-bold text-foreground leading-snug mb-3 line-clamp-2">
                        {peserta.agenda?.title || 'Agenda IPNU Lombok Tengah'}
                      </h3>
                      
                      <div className="space-y-1.5 mb-5 mt-auto text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70 shrink-0" />
                          <span>{peserta.agenda?.date ? new Date(peserta.agenda.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}</span>
                        </div>
                        <div className="flex items-start">
                          <MapPin className="w-3.5 h-3.5 mr-1.5 opacity-70 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{peserta.agenda?.location || '-'}</span>
                        </div>
                      </div>
                      
                      <div className="pt-3 border-t border-border">
                        {peserta.agenda?.sertifikat_form_fields?.length > 0 && !peserta.has_filled_form ? (
                          <Button 
                            onClick={() => handleOpenForm(peserta)} 
                            className="w-full font-semibold bg-primary text-white hover:bg-primary/90 flex items-center justify-center rounded-lg h-11 text-xs"
                          >
                            <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
                            Isi Form Evaluasi Terlebih Dahulu
                          </Button>
                        ) : peserta.sertifikat_file ? (
                          <a href={peserta.sertifikat_file} target="_blank" rel="noopener noreferrer" className="w-full block">
                            <Button className="w-full font-semibold bg-primary text-white hover:bg-primary/90 flex items-center justify-center rounded-lg h-11 text-xs">
                              <Download className="w-3.5 h-3.5 mr-1.5" />
                              Unduh Berkas Sertifikat
                            </Button>
                          </a>
                        ) : (
                          <Link href={`/sertifikat/${peserta.id}/cetak`} target="_blank" className="w-full block">
                            <Button className="w-full font-semibold bg-primary text-white hover:bg-primary/90 flex items-center justify-center rounded-lg h-11 text-xs">
                              <Download className="w-3.5 h-3.5 mr-1.5" />
                              Unduh E-Sertifikat
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

        </div>
      </div>

      {selectedPeserta && selectedPeserta.agenda?.sertifikat_form_fields && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-xl shadow-xl border border-border w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="p-5 border-b border-border flex justify-between items-center bg-card rounded-t-xl">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-foreground">Formulir Evaluasi Kegiatan</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Mohon lengkapi kuesioner singkat sebelum mengunduh sertifikat.</p>
              </div>
              <button 
                onClick={() => setSelectedPeserta(null)} 
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground text-sm"
                aria-label="Tutup Formulir"
              >
                ✕
              </button>
            </div>
            
            <div className="p-5 overflow-y-auto">
              <form id="evaluasiForm" onSubmit={handleFormSubmit} className="space-y-4">
                {selectedPeserta.agenda.sertifikat_form_fields.map((field: any, index: number) => (
                  <div key={field.id || index}>
                    <label className="block text-xs sm:text-sm font-bold text-foreground mb-1.5">
                      {index + 1}. {field.question} <span className="text-destructive">*</span>
                    </label>
                    
                    {field.type === 'text' && (
                      <input 
                        type="text" 
                        required 
                        className="w-full h-10 px-3 border border-border rounded-lg text-sm bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                        value={formResponses[field.id] || ''}
                        onChange={(e) => setFormResponses({...formResponses, [field.id]: e.target.value})}
                      />
                    )}

                    {field.type === 'textarea' && (
                      <textarea 
                        required 
                        rows={3}
                        className="w-full p-3 border border-border rounded-lg text-sm bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                        value={formResponses[field.id] || ''}
                        onChange={(e) => setFormResponses({...formResponses, [field.id]: e.target.value})}
                      />
                    )}

                    {field.type === 'select' && (
                      <select 
                        required 
                        className="w-full h-10 px-3 border border-border rounded-lg text-sm bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                        value={formResponses[field.id] || ''}
                        onChange={(e) => setFormResponses({...formResponses, [field.id]: e.target.value})}
                      >
                        <option value="" disabled>Pilih Jawaban...</option>
                        {(typeof field.options === 'string' ? field.options.split(',') : (field.options || [])).map((opt: string, i: number) => (
                          <option key={i} value={opt.trim()}>{opt.trim()}</option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
              </form>
            </div>
            
            <div className="p-4 border-t border-border bg-card flex justify-end gap-2.5 rounded-b-xl">
              <Button variant="outline" type="button" className="rounded-lg text-xs font-semibold h-10 px-4" onClick={() => setSelectedPeserta(null)} disabled={submittingForm}>
                Batal
              </Button>
              <Button form="evaluasiForm" type="submit" className="rounded-lg text-xs font-semibold bg-primary text-white hover:bg-primary/90 h-10 px-4" disabled={submittingForm}>
                {submittingForm ? 'Menyimpan...' : 'Kirim dan Lanjut Unduh'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
