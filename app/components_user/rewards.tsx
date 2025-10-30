"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RewardCardProps {
  logo?: string;
  title: string;
  description: string;
  rewardText: string;
  images: { src: string; alt: string }[];
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
}

export default function RewardCard({
  logo = "/images/wano-logo.webp",
  title,
  description,
  rewardText,
  images,
  primaryButtonLabel = "Share Wise with friends",
  secondaryButtonLabel = "Learn more",
  onPrimaryAction,
  onSecondaryAction,
}: RewardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-center items-center min-h-screen  p-4"
    >
      <Card className="max-w-2xl w-full rounded-2xl shadow-xl border border-gray-200 bg-white">
        <CardContent className="p-8 space-y-8 text-center">
          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src={logo}
              alt="Wise logo"
              width={100}
              height={40}
              className="object-contain rounded-2xl"
            />
          </div>

          {/* Images */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {images.map((img, i) => (
              <motion.div
                key={i}
                className="rounded-xl overflow-hidden shadow-sm"
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={300}
                  height={200}
                  className="object-cover w-full h-80"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Text */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {description}
            </p>
            <p className="text-lg font-semibold text-green-600">{rewardText}</p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onPrimaryAction}
              className="w-full bg-[#01817a] hover:bg-[#018f88] text-white font-medium rounded-full py-2"
            >
              {primaryButtonLabel}
            </Button>
            <Button
              onClick={onSecondaryAction}
              variant="outline"
              className="w-full border-gray-300 rounded-full text-gray-700 hover:bg-gray-50"
            >
              {secondaryButtonLabel}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
