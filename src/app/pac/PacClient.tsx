"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PacClient({ initialData }: { initialData: any[] }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPacs = initialData.filter((pac) => 
    pac.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    pac.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="bg-background py-10 sm:py-14 md:py-18 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-wider uppercase mb-2 block">
            Jaringan Kaderisasi
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3">
            Direktori PAC IPNU
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed">
            Pimpinan Anak Cabang (PAC) IPNU yang tersebar aktif di 12 kecamatan se-Kabupaten Lombok Tengah.
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Cari kecamatan atau nama PAC..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 bg-card border border-border rounded-xl focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 max-w-6xl">
        {filteredPacs.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground text-sm bg-card rounded-xl border border-border p-6">
            Pimpinan Anak Cabang tidak ditemukan dengan kata kunci tersebut.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredPacs.map((pac) => (
              <Card key={pac.slug} className="border-border hover:border-primary/50 transition-colors group rounded-xl overflow-hidden shadow-sm">
                <CardHeader className="pb-3 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center font-bold shrink-0 border border-primary/20 text-primary text-base">
                      {pac.name.replace("PAC IPNU ", "").charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <CardTitle className="text-base font-bold group-hover:text-primary transition-colors leading-snug truncate">
                        {pac.name}
                      </CardTitle>
                      <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                        <MapPin className="h-3.5 w-3.5 mr-1 text-primary shrink-0" />
                        <span className="truncate">Kecamatan {pac.region}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-3 gap-2 text-center mb-5 p-2.5 rounded-lg bg-surface-container border border-border/40">
                    <div>
                      <p className="text-lg font-black text-primary leading-tight">{pac.pk || 0}</p>
                      <p className="text-[10px] text-muted-foreground font-semibold uppercase mt-0.5">Komisariat</p>
                    </div>
                    <div className="border-x border-border/60">
                      <p className="text-lg font-black text-primary leading-tight">{pac.pr || 0}</p>
                      <p className="text-[10px] text-muted-foreground font-semibold uppercase mt-0.5">Ranting</p>
                    </div>
                    <div>
                      <p className="text-lg font-black text-primary leading-tight">{pac.members || 0}</p>
                      <p className="text-[10px] text-muted-foreground font-semibold uppercase mt-0.5">Kader</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full rounded-lg h-10 text-xs font-semibold border-border hover:bg-surface-container" asChild>
                    <Link href={`/pac/${pac.slug}`}>
                      Lihat Profil PAC <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
