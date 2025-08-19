import { Button } from '@/components/ui/button';
import Link from 'next/link';
import ThreeDCharacter from '@/components/3d-character';

export function Hero() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-secondary-foreground">
                Welcome to IDCamp Interactive
              </h1>
              <p className="max-w-[600px] text-secondary-foreground/80 md:text-xl">
                Experience the future of digital education with Indosat Ooredoo Digital Camp. Explore our programs through interactive 3D.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#about">Learn More</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-primary/50 text-primary hover:bg-primary/10">
                <Link href="#contact">Contact Us</Link>
              </Button>
            </div>
          </div>
          <div className="h-full w-full">
            <ThreeDCharacter style="torus" />
          </div>
        </div>
      </div>
    </section>
  );
}
