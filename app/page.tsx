import fs from "fs";
import path from "path";
import Hero from "@/components/Hero";
import { FloatingNav } from "@/components/FloatingNav";
import { MusicToggle } from "@/components/MusicToggle";
import { Journey } from "@/components/Journey";
import { Invitation } from "@/components/Invitation";
import { Couple } from "@/components/Couple";
import { Events } from "@/components/Events";
import { Countdown } from "@/components/Countdown";
import { Venue } from "@/components/Venue";
import { Footer } from "@/components/Footer";

function getHeroFrames(): string[] {
  const dir = path.join(process.cwd(), "public", "image2");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/image2/${file}`);
}

export default function HomePage() {
  const frames = getHeroFrames();

  return (
    <>
      <FloatingNav />
      <MusicToggle />

      <main className="relative w-full overflow-x-clip">
        <Hero frames={frames} />
        {/* <Journey /> */}
        <Invitation />
        <Couple />
        <Events />
        <Countdown />
        <Venue />
      </main>

      <Footer />
    </>
  );
}
