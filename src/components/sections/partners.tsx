import Image from "next/image"
import ThreeDCharacter from "@/components/3d-character"

export function Partners() {
  return (
    <section id="partners" className="w-full bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Our Partners</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-secondary-foreground">Trusted by Industry Leaders</h2>
            <p className="max-w-[900px] text-secondary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We collaborate with leading technology companies to provide the best curriculum and career opportunities.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="grid grid-cols-2 gap-4">
                <div className="flex justify-center items-center p-4 bg-background rounded-lg">
                    <Image src="https://placehold.co/150x60.png" data-ai-hint="tech logo" width={150} height={60} alt="Partner Logo 1" />
                </div>
                <div className="flex justify-center items-center p-4 bg-background rounded-lg">
                    <Image src="https://placehold.co/150x60.png" data-ai-hint="company logo" width={150} height={60} alt="Partner Logo 2" />
                </div>
                <div className="flex justify-center items-center p-4 bg-background rounded-lg">
                    <Image src="https://placehold.co/150x60.png" data-ai-hint="startup logo" width={150} height={60} alt="Partner Logo 3" />
                </div>
                <div className="flex justify-center items-center p-4 bg-background rounded-lg">
                    <Image src="https://placehold.co/150x60.png" data-ai-hint="tech company" width={150} height={60} alt="Partner Logo 4" />
                </div>
            </div>
             <div className="h-full w-full">
                <ThreeDCharacter style="glass" />
            </div>
        </div>
      </div>
    </section>
  )
}
