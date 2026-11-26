"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { SocialLinks } from "@/components/ui/social-links";

export const Footer = () => {
  const t = useTranslations("footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full overflow-hidden border-t border-border/40 bg-background/95 backdrop-blur-sm relative z-50">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-primary/50 to-transparent opacity-50" />

      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70 tracking-tighter">
            ES.
          </span>
        </div>

        <div className="text-sm text-foreground/60 text-center font-medium">
          <p>© {currentYear} Enzo Sylvestrin. {t("thanks")}</p>
        </div>

        <SocialLinks variant="simple" iconSize="md" />
      </div>

      <div className="pt-6 md:pt-10">
        <p className="mb-4 md:mb-6 text-center text-xs font-semibold tracking-wide text-foreground/50">
          {t("tagline")}
        </p>

        {/* Wordmark gigante, de ponta a ponta e cortado na base */}
        <div aria-hidden="true" className="@container w-full select-none overflow-hidden">
          <motion.p
            initial={{ y: "35%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="-mt-[9cqw] -mb-[8cqw] text-center text-[48cqw] font-bold lowercase leading-[0.8] tracking-[-0.07em] text-primary/[0.18] dark:text-primary/[0.22]"
          >
            enzo
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
