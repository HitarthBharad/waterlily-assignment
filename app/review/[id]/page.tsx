"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Answer {
  title: string
  type: string
  answer_text: string
}

interface Response {
  answers: Answer[]
}


export default function ReviewPage() {
  const params = useParams();
  const [response, setResponse] = useState<Response | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const id = params.id;
  const router = useRouter()

  const fetchResposne = async () => {
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        body: JSON.stringify({ id })
      })

      if (!res.ok) throw new Error("Failed to fetch response");
      const data = await res.json();
      setResponse(data);
    }
    catch (err) {
      toast("Failed to fetch responses, please try again");
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchResposne() }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-muted-forground"> Loading Response...</div>
      </div>
    )
  }

  if (!response) {
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold mb-4">Resposne not found</h2>
      <Button onClick={() => router.push("/form")}>Take Survey</Button>
    </div>
  }

  return (
    <div className="min-h-screen bg-background space-y-6">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="mb-8">
          <h1>Survey Responses</h1>
        </div>
        <div className="space-y-4">
          {
            response?.answers.map((answer, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-medium">
                    {answer.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-md p-3">
                    <p className="text-forground font-medium">
                      {answer.answer_text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))
          }
        </div>
        <div className="flex justify-center gap-4 pt-6">
          <Button variant="outline" onClick={() => router.push('/form')}>
            Take another survey
          </Button>
        </div>
      </div>
    </div>
  )




}