"use client";

import { useState, useEffect, useCallback } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Search, Image as ImageIcon, Filter, Newspaper, TrendingUp } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

interface BeritaItem {
  id: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  image?: string | null;
  category?: string | null;
  authorName?: string | null;
  createdAt: string;
}

const formatDate = (dateStr: string) => {
  try {
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  } catch {
    return dateStr;
  }
};

export function BeritaClient() {
  const [allNews, setAllNews] = useState<BeritaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Semua Berita");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);

  const fetchBerita = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/posts?status=published", { cache: "no-store" });
      const data = await res.json();
      if (data.status === "success") {
        setAllNews(data.data || []);
      }
    } catch (error) {
      console.error("Gagal memuat warta berita:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBerita();
  }, [fetchBerita]);

  const uniqueCategories = Array.from(new Set(allNews.map(n => n.category || "Umum")));
  const categories = ["Semua Berita", ...uniqueCategories];

  const filteredNews = allNews.filter((n) => {
    const matchCategory = activeCategory === "Semua Berita" || n.category === activeCategory;
    const matchSearch = searchQuery === "" ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.excerpt || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const headline = filteredNews[0];
  const remainingNews = filteredNews.slice(1);

  useEffect(() => {
    const handleScroll = () => {
      if (showMobileCategories) setShowMobileCategories(false);
      if (showMobileSearch) setShowMobileSearch(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showMobileCategories, showMobileSearch]);

  return (
    <MainLayout>
      <div className="sticky top-16 z-40 bg-primary shadow-sm text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-0">

            <div className="flex md:hidden items-center justify-between py-2.5">
              <span className="text-white font-bold uppercase tracking-wider text-xs sm:text-sm">
                {activeCategory}
              </span>
              <div className="flex items-center gap-1 text-white">
                <button
                  onClick={() => { setShowMobileSearch(!showMobileSearch); setShowMobileCategories(false); }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Cari Berita"
                >
                  <Search className="h-5 w-5" />
                </button>
                <button
                  onClick={() => { setShowMobileCategories(!showMobileCategories); setShowMobileSearch(false); }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Pilih Kategori"
                >
                  <Filter className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="hidden md:flex overflow-x-auto hide-scrollbar w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-4 whitespace-nowrap text-center text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "text-white font-bold border-b-2 border-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hidden md:block relative group w-64 lg:w-72 shrink-0 py-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/70" />
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-4 bg-white/15 hover:bg-white/20 focus:bg-white focus:text-foreground border border-white/25 rounded-lg focus:outline-none placeholder:text-white/70 focus:placeholder:text-muted-foreground text-sm text-white transition-all"
              />
            </div>
          </div>
        </div>

        {showMobileCategories && (
          <div className="fixed inset-0 z-40" onClick={() => setShowMobileCategories(false)} aria-hidden="true" />
        )}

        <AnimatePresence>
          {showMobileCategories && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="md:hidden absolute top-full left-0 w-64 h-[calc(100vh-124px)] bg-background shadow-xl border-r border-border z-50 text-foreground overflow-y-auto"
            >
              <div className="flex flex-col py-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setShowMobileCategories(false); }}
                    className={`px-4 py-3.5 text-left text-xs sm:text-sm border-b border-border last:border-0 transition-colors ${
                      activeCategory === cat ? "bg-primary/10 text-primary font-bold border-l-4 border-l-primary" : "text-foreground hover:bg-surface-container"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {showMobileSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-primary px-4 pb-3 absolute top-full left-0 w-full z-30 shadow-md border-t border-white/20 text-white"
            >
              <div className="relative w-full mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                <input
                  type="text"
                  placeholder="Cari berita..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-9 pr-4 bg-white text-foreground rounded-lg focus:outline-none text-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-8 sm:py-12 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">

          <div className="lg:col-span-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {loading && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-8 pb-8 border-b border-border/60">
                      <div className="md:col-span-7">
                        <Skeleton className="w-full aspect-[16/10] rounded-xl" />
                      </div>
                      <div className="md:col-span-5 flex flex-col justify-center space-y-3">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-7 w-full" />
                        <Skeleton className="h-7 w-3/4" />
                        <Skeleton className="h-16 w-full" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex flex-col space-y-3 bg-card border border-border/60 rounded-xl p-4">
                          <Skeleton className="w-full aspect-[16/10] rounded-lg" />
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-5 w-full" />
                          <Skeleton className="h-10 w-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {!loading && filteredNews.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center bg-card rounded-xl border border-border p-6">
                    <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-4">
                      <Newspaper className="w-8 h-8 text-muted-foreground/40" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">Belum Ada Berita</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm max-w-sm">
                      {searchQuery
                        ? `Tidak ada warta berita yang cocok dengan kata kunci "${searchQuery}".`
                        : activeCategory !== "Semua Berita"
                          ? `Belum ada warta berita pada kategori "${activeCategory}".`
                          : "Belum ada berita yang dipublikasikan saat ini."}
                    </p>
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="mt-4 text-primary text-xs font-semibold hover:underline">
                        Hapus filter pencarian
                      </button>
                    )}
                  </div>
                )}

                {!loading && filteredNews.length > 0 && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-8 pb-8 border-b border-border/60">
                      {headline && (
                        <Link href={`/berita/${headline.slug}`} className="group block md:col-span-7">
                          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-muted border border-border">
                            {headline.image ? (
                              <img src={headline.image} alt={headline.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-surface-container">
                                <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
                              </div>
                            )}
                          </div>
                          <div className="mb-2">
                            <span className="bg-primary text-white px-2.5 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider">
                              {headline.category || "Umum"}
                            </span>
                          </div>
                          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                            {headline.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                            {headline.excerpt || ""}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                            <span>{formatDate(headline.createdAt)}</span>
                            {headline.authorName && (
                              <>
                                <span className="w-1 h-1 rounded-full bg-border" />
                                <span>Oleh: {headline.authorName}</span>
                              </>
                            )}
                          </div>
                        </Link>
                      )}

                      <div className="md:col-span-5 flex flex-col gap-5 justify-between">
                        {remainingNews.slice(0, 2).map((news) => (
                          <Link href={`/berita/${news.slug}`} key={news.id} className="group block pb-5 border-b last:border-0 last:pb-0 border-border/50">
                            <div className="flex flex-row md:flex-col gap-3.5">
                              <div className="w-28 h-20 md:w-full md:h-auto md:aspect-[16/10] rounded-lg bg-muted shrink-0 overflow-hidden relative border border-border">
                                {news.image ? (
                                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-surface-container">
                                    <ImageIcon className="h-6 w-6 text-muted-foreground/30" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <span className="bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded text-[10px] font-semibold uppercase mb-1.5 inline-block">
                                  {news.category || "Umum"}
                                </span>
                                <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-1.5">
                                  {news.title}
                                </h3>
                                <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
                                  <span>{formatDate(news.createdAt)}</span>
                                  {news.authorName && (
                                    <>
                                      <span className="w-1 h-1 rounded-full bg-border" />
                                      <span>Oleh: {news.authorName}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col">
                      {remainingNews.slice(2).map((news) => (
                        <Link href={`/berita/${news.slug}`} key={news.id} className="group block py-4 sm:py-5 border-b border-border/50 last:border-0">
                          <div className="flex flex-row justify-between gap-4">
                            <div className="flex flex-col justify-center flex-1">
                              <span className="bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded text-[10px] font-semibold uppercase w-fit mb-2">
                                {news.category || "Umum"}
                              </span>
                              <h3 className="text-sm sm:text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1.5 line-clamp-2">
                                {news.title}
                              </h3>
                              <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2 leading-relaxed hidden sm:block mb-2">
                                {news.excerpt || ""}
                              </p>
                              <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
                                <span>{formatDate(news.createdAt)}</span>
                                {news.authorName && (
                                  <>
                                    <span className="w-1 h-1 rounded-full bg-border" />
                                    <span>Oleh: {news.authorName}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className="w-24 h-20 sm:w-36 sm:h-24 md:w-44 md:h-28 rounded-lg bg-muted shrink-0 overflow-hidden relative border border-border">
                              {news.image ? (
                                <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-surface-container">
                                  <ImageIcon className="h-6 w-6 text-muted-foreground/30" />
                                </div>
                              )}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4">
            <div className="space-y-6 hidden lg:block">
              {loading && (
                <div className="bg-card rounded-xl p-5 sm:p-6 border border-border shadow-sm space-y-4">
                  <Skeleton className="h-5 w-32" />
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex gap-3">
                        <Skeleton className="w-5 h-6 shrink-0" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-3 w-16" />
                          <Skeleton className="h-4 w-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {!loading && allNews.length > 0 && (
                <div className="bg-card rounded-xl p-5 sm:p-6 border border-border shadow-sm">
                  <h3 className="text-base font-bold mb-4 flex items-center gap-2 text-foreground border-b border-border pb-3">
                    <TrendingUp className="w-4 h-4 text-primary" /> Warta Terkini
                  </h3>
                  <div className="space-y-4">
                    {allNews.slice(0, 5).map((item, index) => (
                      <Link href={`/berita/${item.slug}`} key={item.id} className="flex gap-3 group">
                        <div className="text-2xl font-black text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0 w-5 text-center leading-none">
                          {index + 1}
                        </div>
                        <div className="flex-1 border-b border-border/40 pb-3 last:border-0 last:pb-0">
                          <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-0.5 block">
                            {item.category || "Umum"}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2 text-foreground">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}
