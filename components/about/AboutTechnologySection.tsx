"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

/* Motion config */
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
    },
  },
};

export default function AboutTechnologySection({
  image = "/logos/hakkimizda2.jpg",
}: {
  image?: string;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* ===================== */}
        {/* ÜST BÖLÜM (MEVCUT) */}
        {/* ===================== */}

        {/* Image */}
        <div className="mb-14 overflow-hidden rounded-2xl shadow-md ring-1 ring-black/10">
          <Image
            src={image}
            alt="Ar-Ge ve Teknoloji"
            width={1400}
            height={600}
            className="h-[260px] w-full object-cover sm:h-[320px] md:h-[420px]"
          />
        </div>

        {/* Text */}
        <div className="w-full space-y-6 text-m leading-relaxed text-neutral-600">
          <p className="font-semibold text-neutral-800">
            Hizmet vermeye başladığımız günden itibaren gelişen teknolojiyi ve
            sektörel trendleri yakından takip ederek gelişimimizi sürdürdük,
            sürdürmeye devam ediyoruz.
          </p>

          <p className="text-muted-foreground">
            Bu doğrultuda günümüz ticaretinin ihtiyaçlarını karşılama amacıyla
            da girişimlerde bulunduk.
          </p>

          <p className="text-muted-foreground">
            Müşteri ihtiyaçlarını en doğru şekilde karşılayabilmek adına Ar-Ge
            yatırımlarımızı artırdık. Bu süreçte Ar-Ge çalışmalarımızda 3D
            teknolojisinden de faydalandık. 2018 yılında Ar-Ge ve 3D birimimizi
            faaliyete geçirdik. Böylece müşterilerimize ücretsiz Ar-Ge ve
            planlama hizmeti alma imkânı da sunmaya başladık.
          </p>

          <p className="text-muted-foreground">
            Bununla birlikte 3D print, planlama, kalıplama, seri üretim, montaj,
            paketleme ve sevkiyat süreçlerinin tamamını bünyesinde bulunduran
            bir firma olarak; müşterilerimizin ürün üretiminden önce ihtiyaç
            duyduğu prototip ürün ve üretilecek ürünün araştırma-geliştirme
            ihtiyacını karşılamayı başardık.
          </p>

          <p className="text-muted-foreground">
            Ceyhunlar Plastik Sanayi ve Ticaret Ltd. Şti. olarak sizin
            düşündüklerinizi hayata geçirmeye odaklanarak hizmet vermeye devam
            ediyoruz.
          </p>
        </div>

        {/* ===================== */}
        {/* ALT YENİ BÖLÜM */}
        {/* ===================== */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-24 grid items-center gap-16 lg:grid-cols-[45%_55%]"
        >
          {/* LEFT – IMAGE */}
          <motion.div variants={item} className="relative lg:-mt-10">
            <AspectRatio ratio={3 / 4}>
              <Image
                src="/logos/hakkimizda3.png"
                alt="Plastik İhtiyaçlarında Lider Çözüm"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority={false}
              />
            </AspectRatio>
          </motion.div>

          {/* RIGHT – TEXT */}
          <motion.div variants={item} className="space-y-4 text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">
              Plastik İhtiyaçlarınızda{" "}
              <span className="text-[var(--color-brand)]">Lider</span> Çözüm
              Ortağınız!
            </h3>

            <h4 className="text-lg font-semibold italic text-muted-foreground">
              “Yüksek Kalite ve Güven Standartlarıyla…”
            </h4>

            <p className="text-base leading-relaxed text-muted-foreground">
              Bir şirketin kalbi ve ruhu, yaratıcılık ve yeniliktir. Ancak azim
              ve işe duyulan sevgi olmazsa başarıya ulaşmak da mümkün değildir.
              Ceyhunlar Plastik olarak yola çıktığımız ilk günden beri işimize
              olan tutkumuzu azimle taçlandırıyoruz.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
