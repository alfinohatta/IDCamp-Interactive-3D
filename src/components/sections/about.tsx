import ThreeDCharacter from '@/components/3d-character';

export function About() {
  return (
    <section id="about" className="w-full bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1 h-full w-full">
            <ThreeDCharacter style="torus" />
          </div>
          <div className="flex flex-col justify-center space-y-4 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">About Us</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Vision for a Digital Indonesia</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                IDCamp (Indosat Ooredoo Digital Camp) is a scholarship program from Indosat Ooredoo to create young Indonesian developers and programmers who are ready to compete in the digital economy. As a flagship CSR initiative in Digital Education, our mission is to build Indonesia as a true Digital Nation.
              </p>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We go beyond basic training by offering comprehensive learning paths, global standard certifications, and direct access to career opportunities. Our goal is to cultivate a new generation of tech talent equipped with the advanced skills needed to drive innovation and shape the digital landscape of tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
