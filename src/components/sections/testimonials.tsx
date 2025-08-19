import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import ThreeDCharacter from "@/components/3d-character"
import { Quote } from "lucide-react"

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">From Our Scholars</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear what our successful graduates have to say about their IDCamp experience. Their journeys from aspiring developers to tech professionals are our greatest pride.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="grid gap-6">
            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-4">
                  "The hands-on projects were a game-changer. IDCamp didn't just teach me theory; it gave me the practical skills and confidence to build a real-world portfolio that secured my first-ever developer role."
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="person portrait" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Ahmad Syaifullah</p>
                    <p className="text-sm text-muted-foreground">Frontend Developer Graduate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-4">
                  "The mentorship and networking opportunities were invaluable. Connecting with industry experts gave me insights that I couldn't get anywhere else and opened doors to my current position at a top tech company."
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="woman smiling" />
                    <AvatarFallback>RD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Rina Dewi</p>
                    <p className="text-sm text-muted-foreground">Backend Developer Graduate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="h-full w-full">
            <ThreeDCharacter style="metal" />
          </div>
        </div>
      </div>
    </section>
  )
}
