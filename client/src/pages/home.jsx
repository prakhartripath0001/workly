import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import DashboardMock from '@/components/dashboard-mock'
import { features, steps } from '@/lib/data'

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-14 pb-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <p className="text-base font-medium text-primary">
            A better way to work together
          </p>
          <h1 className="mt-4 text-[2.75rem] leading-[1.08] font-semibold tracking-tight">
            Bring your team&rsquo;s
            <br />
            work together.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Plan projects, manage tasks and collaborate with your team in one
            organized workspace. Everything you need to keep work moving
            forward.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-11 rounded-full px-6 text-[15px]"
              asChild
            >
              <Link to="/register">
                Get started for free
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-6 text-[15px]"
              asChild
            >
              <Link to="/features">Explore features</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-3xl bg-muted p-5 sm:p-6">
          <DashboardMock />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            What Workly offers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Everything in one place.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Simple tools to help your team stay organized and productive.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="gap-3">
              <CardHeader>
                <span className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                  <feature.icon className="size-5 text-primary" />
                </span>
                <CardTitle className="mt-2 text-base font-semibold">
                  {feature.title}
                </CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-start">
          <div className="max-w-md">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl leading-snug font-semibold tracking-tight">
              Get started in three simple steps.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Set up your workspace, organize your work and get your team
              moving in minutes.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="flex items-start gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <Card className="flex-1">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      {step.title}
                    </CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="text-3xl font-semibold tracking-tight">
            Make teamwork simpler.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-primary-foreground/80">
            Bring your projects, people and work together with Workly.
          </p>
          <Button
            size="lg"
            className="mt-8 h-11 rounded-full bg-white px-6 text-[15px] text-primary hover:bg-white/90"
            asChild
          >
            <Link to="/register">
              Create your workspace
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}

export default Home
