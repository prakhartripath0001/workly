import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import InfoPage from '@/pages/info-page'
import { features } from '@/lib/data'

function FeaturesPage() {
  return (
    <InfoPage
      title="Features"
      description="Everything Workly offers, from project management to workflow automation — all in one organized workspace."
    >
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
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
    </InfoPage>
  )
}

export default FeaturesPage
