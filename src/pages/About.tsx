import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { Quote } from "lucide-react";

const About = () => {
  return (
    <>
      <SEO
        title="About Dr. Rajat K. Thukral | RCI-Registered Clinical Psychologist, Gurugram"
        description="Psy.D. clinical psychologist with 20+ years of experience in India and the U.S. Trauma-informed, integrative therapy based in Gurugram, with online-only sessions."
        canonical="https://www.innerhorizon.in/about"
      />
      <main className="min-h-screen bg-background">
      <div className="site-container page-section">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <h1 className="page-title mb-6 max-sm:text-[clamp(30px,9vw,40px)]">
              <span className="block">Meet</span>
              <span className="block whitespace-nowrap">Dr. Rajat K. Thukral</span>
            </h1>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-10 lg:gap-16 items-start max-w-5xl mx-auto">
            <p className="measure text-lg text-foreground/80">
              I am an RCI-registered clinical psychologist with more than 20 years of experience 
              in supporting adults, couples, and families across India and the U.S. My work focuses 
              on helping people find clarity, connection, and a deeper sense of meaning.
            </p>
            <img
              src="/dr-rajat-thukral.jpg"
              alt="Dr. Rajat K. Thukral, clinical psychologist"
              width={320}
              height={400}
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-gentle"
            />
          </div>
        </div>

        {/* Training Background */}
        <section className="mb-16 md:mb-24">
          <h2 className="section-title mb-8 text-center">My Training Background</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="interactive-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-heading">Psy.D. in Clinical Psychology</h3>
                    <p className="text-muted-foreground">California Institute of Integral Studies, San Francisco, USA</p>
                  </div>
                  <div>
                    <h3 className="text-lg text-heading">Predoctoral Internship</h3>
                    <p className="text-muted-foreground">Miami University Counseling Center, Ohio, USA</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-heading">Postdoctoral Fellowship</h3>
                    <p className="text-muted-foreground">Miami University Counseling Center, Ohio, USA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="interactive-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-heading">MA in Applied Clinical Psychology</h3>
                    <p className="text-muted-foreground">Pennsylvania State University, USA</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-heading">MA in Applied Psychology</h3>
                    <p className="text-muted-foreground">University of Delhi, India</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Clinical experience */}
        <section className="mb-16">
          <h2 className="section-title mb-8 text-center">Clinical experience</h2>

          <div className="space-y-6">
            <Card className="interactive-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3 text-heading">Clinical Experience</h3>
                <p className="text-muted-foreground">
                  Gained extensive clinical experience in the U.S. and India — from university counselling 
                  centres to private practice — grounded in both western scientific models and the cultural 
                  depth of Indian therapeutic needs.
                </p>
              </CardContent>
            </Card>

            <Card className="interactive-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3 text-heading">Training & Workshops</h3>
                <p className="text-muted-foreground">
                  Trainer & workshop facilitator specializing in mindfulness, resilience, LGBTQIA+ inclusion, 
                  stress management in corporate, NGO, and academic settings.
                </p>
              </CardContent>
            </Card>

            <Card className="interactive-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3 text-heading">Supervision & Mentorship</h3>
                <p className="text-muted-foreground">
                  Supervisor and mentor to graduate trainees, early-career therapists, and interns, 
                  supporting culturally sensitive, ethical professional growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>


        {/* Quote */}
        <section className="py-16">
          <Card className="max-w-4xl mx-auto border-none shadow-gentle bg-muted/30">
            <CardContent className="p-8 text-center">
              <Quote className="h-8 w-8 text-healing-sage mx-auto mb-4" />
              <blockquote className="text-xl lg:text-2xl font-medium text-foreground mb-4">
                "The privilege of a lifetime is to become who you truly are."
              </blockquote>
              <cite className="text-muted-foreground">— Carl Jung</cite>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
    </>
  );
};

export default About;