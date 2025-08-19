import { SurveyFormComponent } from "@/components/survey-form";

export default function SurveyFormPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Survey Form</h1>
          <p className="text-muted-foreground"> Please answer the folloring questions</p>
        </div>
        <SurveyFormComponent />
      </div>
    </div>
  )
}