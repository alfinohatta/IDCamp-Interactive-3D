import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import ThreeDCharacter from "@/components/3d-character"
import { Calendar } from "lucide-react"

export function Events() {
  return (
    <section id="events" className="w-full bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Events</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Connect and Grow with Our Community</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our events are designed to foster learning, collaboration, and networking. From expert-led webinars to hands-on hackathons, there's always an opportunity to connect with fellow tech enthusiasts and industry leaders.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 md:grid-cols-2 md:gap-12">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Webinar: The Future of AI in Southeast Asia</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>October 25, 2024</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Join us for an insightful session on how Artificial Intelligence is transforming industries across the region and what it means for future developers.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Hackathon: Sustainable Tech Challenge</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>November 10-12, 2024</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>A 3-day competitive event where you'll collaborate to build innovative digital solutions that address real-world environmental challenges.</p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>Workshop: Mastering 3D on the Web</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>December 5, 2024</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>A hands-on workshop covering the fundamentals of creating immersive 3D experiences for the web using modern libraries and techniques.</p>
              </CardContent>
            </Card>
          </div>
          <div className="h-full w-full">
            <ThreeDCharacter style="abstract" />
          </div>
        </div>
      </div>
    </section>
  )
}
