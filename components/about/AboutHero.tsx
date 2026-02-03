"use client";

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { VideoFrame } from "@/components/ui/VideoFrame";

export default function AboutHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/logos/hakkimizda.jpg"
          alt="About background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12 text-white text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold sm:text-5xl lg:text-6xl">
          Özel Üretimde
        </h1>
        <h2 className="text-4xl font-semibold">Güvenilir İş Ortağınız</h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
          Projeden seri üretime uzanan süreçte; mühendislik, tasarım ve üretim
          kabiliyetimizi tek çatı altında sunuyoruz.
        </p>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="mt-10 gap-3 bg-white text-black hover:bg-white/90"
            >
              <Play className="h-5 w-5" />
              Tanıtım Videosu
            </Button>
          </DialogTrigger>

          <DialogContent
            className="
                w-[96vw]
                max-w-[90vw]
                lg:max-w-screen-2xl
                bg-black
                p-0
                border-none
                shadow-2xl
              "
          >
            <DialogHeader className="mb-4">
              <DialogTitle className="text-white text-lg">
                Tanıtım Videosu
              </DialogTitle>
            </DialogHeader>

            {/* 🔁 BURADA VİDEO SEÇİMİ */}

            {/* YouTube */}
            <VideoFrame
              type="youtube"
              src="https://www.youtube.com/embed/42mrTRiExjs?rel=0&autoplay=1"
              title="Tanıtım Videosu"
            />

            {/*
            // Self-hosted MP4 (alternatif)
            <VideoFrame
              type="self"
              src="/videos/intro.mp4"
              poster="/images/video-poster.jpg"
            />
            */}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
