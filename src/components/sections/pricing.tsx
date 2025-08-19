import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import ThreeDCharacter from "@/components/3d-character"
import { Check } from "lucide-react"
import Link from "next/link"

export function Pricing() {
  return (
    <section id="pricing" className="w-full bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Pricing</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-secondary-foreground">Invest in Your Future, For Free</h2>
            <p className="max-w-[900px] text-secondary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We believe that financial barriers should never stand in the way of talent. That's why IDCamp is a fully-funded scholarship program. Your only investment is your time and dedication. We provide the tools, the network, and the opportunities—you bring the passion.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 md:grid-cols-2 md:gap-12">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>IDCamp Scholarship</CardTitle>
              <CardDescription>Your all-access pass to a career in tech, completely free of charge.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="text-4xl font-bold">Free</div>
              <ul className="grid gap-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Comprehensive, expert-led courses</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Globally recognized certification</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Direct connections to career opportunities</span>
                </li>
                 <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Portfolio-building hands-on projects</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button className="w-full" asChild>
                <Link href="#careers">Apply Now</Link>
              </Button>
            </CardFooter>
          </Card>
          <div className="h-full w-full">
            <ThreeDCharacter style="wireframe" />
          </div>
        </div>
      </div>
    </section>
  )
}
