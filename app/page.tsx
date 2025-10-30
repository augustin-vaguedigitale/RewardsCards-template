"use client";
import RewardCard from "./components_user/rewards";

export default function Home() {

  
  return (
    <div className="flex min-h-screen items-center justify-center bg-cyan-50 stroke-slate-300 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <RewardCard
        title="Your rewards are waiting"
        description="Right now, you’re missing out. Wise customers like you are earning rewards simply by sharing the benefits of Wise with friends and family."
        rewardText="50 GBP"
        images={[
          { src: "/images/ps1.jpg", alt: "Friends using Wise" },
          { src: "/images/ps2.jpg", alt: "Wise card" },
          { src: "/images/ps3.jpg", alt: "Happy customer" },
        ]}
       onPrimaryAction={() => alert("Share Wise clicked!")}
      onSecondaryAction={() => alert("Learn more clicked!")}
      />
      </main>
    </div>
  );
}
