"use client";

import { useState } from "react";
import { Search, MapPin, ArrowRight, Building2, Users, School } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PacClient({ initialData }: { initialData: any[] }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPacs = initialData.filter((pac) => 
    pac.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (pac.region && pac.region.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      {/* Header Section */}
      <div className="bg-background py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
            Jaringan Kaderisasi Wilayah
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3">
            Direktori PAC IPNU
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            Pimpinan Anak Cabang (PAC) IPNU yang tersebar dan aktif mengawal kaderisasi di 12 kecamatan se-Kabupaten Lombok Tengah.
          </p>
          
          {/* Search Box */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Cari kecamatan atau nama PAC..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 bg-card border border-border/80 rounded-xl focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all shadow-xs placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 max-w-6xl">
        
        {/* Count Indicator */}
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-border/60 text-xs sm:text-sm text-muted-foreground font-medium">
          <span>Menampilkan <strong className="text-foreground">{filteredPacs.length}</strong> Pimpinan Anak Cabang</span>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")} 
              className="text-primary font-semibold hover:underline"
            >
              Reset pencarian
            </button>
          )}
        </div>

        {filteredPacs.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground text-sm bg-card rounded-2xl border border-border p-6 max-w-md mx-auto">
            <Building2 className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <h3 className="font-bold text-foreground text-base mb-1">PAC Tidak Ditemukan</h3>
            <p className="text-xs text-muted-foreground">
              Tidak ada Pimpinan Anak Cabang yang cocok dengan kata kunci &quot;{searchQuery}&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredPacs.map((pac) => {
              const cleanRegion = (pac.region || "").replace(/^Kec\.\s*/i, "");
              return (
                <div 
                  key={pac.slug} 
                  className="group flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-card border border-border/80 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10 tracking-wide">
                        PAC IPNU
                      </span>
                      <div className="flex items-center text-xs text-muted-foreground font-medium">
                        <MapPin className="h-3.5 w-3.5 mr-1 text-primary shrink-0" />
                        <span className="truncate">{cleanRegion ? `Kec. ${cleanRegion}` : "Lombok Tengah"}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-4 leading-snug">
                      {pac.name}
                    </h3>

                    {/* Metrics Row (Cardless, airy, and clean) */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-surface-container-low/80 border border-border/50 text-center mb-5">
                      <div>
                        <span className="text-base sm:text-lg font-extrabold text-primary block leading-tight">
                          {pac.pk || 0}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider block mt-0.5">
                          Komisariat
                        </span>
                      </div>
                      <div className="border-x border-border/60">
                        <span className="text-base sm:text-lg font-extrabold text-primary block leading-tight">
                          {pac.pr || 0}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider block mt-0.5">
                          Ranting
                        </span>
                      </div>
                      <div>
                        <span className="text-base sm:text-lg font-extrabold text-primary block leading-tight">
                          {pac.members || 0}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider block mt-0.5">
                          Kader
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Link */}
                  <Button 
                    variant="outline" 
                    className="w-full h-10 rounded-xl text-xs font-semibold border-border hover:bg-muted text-foreground group-hover:border-primary/40 transition-colors" 
                    asChild
                  >
                    <Link href={`/pac/${pac.slug}`}>
                      <span>Lihat Profil PAC</span>
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
