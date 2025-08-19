import { Button } from "@/components/ui/button"
import ThreeDCharacter from "@/components/3d-character"
import Link from "next/link"

export function Careers() {
  return (
    <section id="careers" className="w-full bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="h-full w-full">
            <ThreeDCharacter style="funky" />
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Careers</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Shape the Digital Future</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Are you driven to make a difference? We are building a team of innovators, educators, and visionaries dedicated to empowering Indonesia's next generation of tech talent. If you are ready to inspire, create, and lead, explore our open positions and find your place in the digital revolution.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#">View Openings</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
