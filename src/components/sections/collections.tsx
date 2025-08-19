import { Card, CardContent } from "@/components/ui/card"
import ThreeDCharacter from "@/components/3d-character"
import Image from "next/image"
import { Gamepad2 } from "lucide-react"

export function Collections() {
  return (
    <section id="collections" className="w-full bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Collections</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">From Learning to Launching</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our scholars don't just learn—they create. Dive into our gallery of innovative projects, where cutting-edge skills meet creative solutions. See how IDCamp graduates are building the future, one project at a time, from sophisticated mobile apps to immersive 3D experiences.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          <Card>
            <CardContent className="p-0">
              <Image
                src="https://placehold.co/600x400.png"
                alt="Project 1"
                width={600}
                height={400}
                className="rounded-t-lg object-cover"
                data-ai-hint="mobile app"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">HealthTrack AI</h3>
                <p className="text-sm text-muted-foreground">A smart health monitoring app that uses AI to provide personalized fitness and nutrition plans.</p>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardContent className="p-0">
              <div className="flex items-center justify-center h-full aspect-video">
                <ThreeDCharacter style="icosahedron" className="min-h-0" />
              </div>
               <div className="p-4">
                <h3 className="text-lg font-bold">ArchViz Pro</h3>
                <p className="text-sm text-muted-foreground">An interactive 3D architectural visualization for a modern sustainable housing complex.</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-0">
                <div className="flex items-center justify-center h-full aspect-video bg-muted rounded-t-lg">
                    <Gamepad2 className="w-16 h-16 text-primary" />
                </div>
                <div className="p-4">
                <h3 className="text-lg font-bold">Nusantara Adventures</h3>
                <p className="text-sm text-muted-foreground">An educational web game that takes players on a journey through Indonesian history and folklore.</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
