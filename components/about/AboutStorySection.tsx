"use client";

import { motion, type Variants } from "motion/react";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const container: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      staggerChildren: 0.08,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export default function AboutStorySection({
  imageUrl = "/images/about/about-wide.jpg",
}: {
  imageUrl?: string;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Header */}
          <motion.div variants={item} className="w-full text-left">
            <p className="text-sm font-semibold tracking-wide text-[var(--color-brand)]">
              CEYHUNLAR PLASTİK SANAYİ VE TİCARET LİMİTED ŞİRKETİ:
            </p>
            <h2 className="mt-2 text-3xl md:text-5xl font-bold tracking-tight text-neutral-900">
              Hakkımızda
            </h2>
          </motion.div>

          {/* Text blocks (tek sütun, screenshot gibi) */}
          <motion.div
            variants={item}
            className="mt-8 w-full space-y-6 text-left text-[15px] leading-relaxed text-neutral-600"
          >
            <p>
              Ceyhunlar Plastik Sanayi ve Ticaret Limited Şirketi olarak
              temellerimizi İzmir’de attık ve kapılarımızı dünyaya açtık. 2001
              yılından bu yana faaliyet gösterdiğimiz bağlantı elemanları ve
              aksesuarları üretiminde farkımızı ortaya koyduk ve tüm dünyaya
              hizmet vermeye başladık.
            </p>

            <p>
              850’den fazla bayimiz ve 12.000’i aşkın müşterimiz ile Türkiye
              başta olmak üzere 44’ten fazla ülkede yerli ve milli bir marka
              olarak ülkemizi temsil ediyoruz.
            </p>

            <p>
              Gelişen üretim teknolojilerimiz ve sürekli artan ürün gamımız
              sayesinde aralarında mobilya, otomotiv, medikal, savunma sanayi,
              inşaat, elektronik, gıda ve iş güvenliğinin de bulunduğu 15 ayrı
              sektöre hizmet vermeye başladık.
            </p>

            <p>
              Bu süreçte gücümüzü, geliştirdiğimiz ileri teknolojilerden alarak
              çevreye karşı hassasiyet ile üretim, zamanında teslimat ve yüksek
              kalite gibi nitelikleri firmamızın ismiyle özdeştirdik.
            </p>

            <p>
              Böylece yola çıkarken misyonumuz olarak belirlediğimiz kusursuz
              müşteri memnuniyetini sağlama ve evrensel değerleri kaybetmeme
              ilkelerimizden taviz vermeden hizmet vermeye devam ediyoruz.
            </p>

            <p>
              Her geçen gün artırdığımız üretim hacmimiz ile verimlilik
              konusunda da farkımızı ortaya koyarak 12.000 kalemden fazla ürün
              üretimiyle bireysel ve kurumsal tüm müşterilerimizin ihtiyaçlarını
              verimli bir şekilde karşılamayı başardık.
            </p>
          </motion.div>

          {/* Single wide image */}
          <motion.div variants={item} className="mt-12">
            <div className="overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-black/10">
              <img
                src={imageUrl}
                alt="Ceyhunlar Plastik"
                className="h-[420px] w-full object-cover md:h-[520px]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
