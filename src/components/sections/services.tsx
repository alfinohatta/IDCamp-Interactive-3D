import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ThreeDCharacter from '@/components/3d-character';
import { Code, Smartphone, Globe } from 'lucide-react';

export function Services() {
  return (
    <section id="services" className="w-full bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Our Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-secondary-foreground">Specialized Learning Tracks</h2>
            <p className="max-w-[900px] text-secondary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a range of specialized learning tracks designed to equip you with the most in-demand digital skills. Each program provides a comprehensive curriculum, hands-on projects, and global certification to prepare you for a career in tech.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="grid gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Smartphone className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>Android Development</CardTitle>
                  <CardDescription>Dive into mobile development and learn to build modern, user-friendly Android applications from scratch, from UI design to backend integration.</CardDescription>
                </div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Code className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>Frontend Development</CardTitle>
                  <CardDescription>Master the art of creating beautiful, responsive, and highly interactive user interfaces using the latest web technologies and frameworks.</CardDescription>
                </div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Globe className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>Backend Development</CardTitle>
                  <CardDescription>Learn to develop robust, scalable, and secure server-side applications, APIs, and database systems that power modern web services.</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>
          <div className="h-full w-full">
            <ThreeDCharacter style="sphere" />
          </div>
        </div>
      </div>
    </section>
  );
}
