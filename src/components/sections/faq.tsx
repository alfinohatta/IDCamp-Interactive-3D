import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import ThreeDCharacter from "@/components/3d-character"

export function FAQ() {
  return (
    <section id="faq" className="w-full bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-secondary-foreground">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-secondary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Find answers to common questions about the IDCamp scholarship program, covering everything from eligibility and costs to curriculum and career prospects.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 md:grid-cols-2 md:gap-12">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is IDCamp really free?</AccordionTrigger>
              <AccordionContent>
                Yes, absolutely. IDCamp is a full scholarship program provided by Indosat Ooredoo. There are no hidden fees or charges for any of the selected participants. Your commitment and passion are your only investment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Who is eligible to apply?</AccordionTrigger>
              <AccordionContent>
                The program is open to all young Indonesians who meet the specified requirements for each learning path. We welcome applicants from diverse backgrounds who are passionate about technology and eager to learn. Please check the official requirements page for detailed criteria.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What do I get after graduating?</AccordionTrigger>
              <AccordionContent>
                Upon successful completion, graduates receive a globally recognized certificate to validate their skills. More importantly, they gain access to a strong network and exclusive career opportunities with our extensive list of industry partners.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How is the learning process conducted?</AccordionTrigger>
              <AccordionContent>
                Our program is fully online to provide flexibility. The learning process combines self-paced modules with live, interactive webinars led by industry experts, supplemented by hands-on projects that help you build a solid portfolio.
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-5">
              <AccordionTrigger>Do I need prior coding experience?</AccordionTrigger>
              <AccordionContent>
                It depends on the learning path. While some advanced tracks may require foundational knowledge, many of our programs are designed for beginners. We aim to make digital education accessible to everyone with the drive to succeed.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div className="h-full w-full">
            <ThreeDCharacter style="minimal" />
          </div>
        </div>
      </div>
    </section>
  )
}
