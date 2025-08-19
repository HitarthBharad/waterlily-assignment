"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Question } from "./questions";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";


interface QuestionData {
  id: string,
  title: string,
  description?: string,
  type: 'text' | 'number' | 'date' | 'select',
  options?: string[]
}


export function SurveyFormComponent() {
  const [questions, setQuestions] = useState<QuestionData[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const router = useRouter();

  const fetchQuestions = async () => {
    try {
      const response = await fetch("/api/questions");
      if (!response.ok) {
        toast("Failed to load questions");
      }
      const { questions: data } = await response.json();
      setQuestions(data);
    }
    catch (err) {
      console.error(err);
      toast("Failed to load questions");
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchQuestions() }, []);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value
    }))
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        body: JSON.stringify({
          answers: Object.entries(answers).map(([questionId, value]) => ({
            questionId,
            value
          }))
        })
      })

      if (!response.ok) throw new Error("Failed to submit");

      const result = await response.json();
      toast("Survey Submitted!");

      router.push(`/review/${result.id}`)
    }
    catch (err) {
      toast("Failed to submit the form, please try again")
    }
    finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {
        questions.map(question => (
          <Question
            key={question.id}
            question={question}
            value={answers[question.id] || ""}
            onChange={(value) => handleAnswerChange(question.id, value)}
          />
        ))
      }
      <div className="flex justify-center pt-6">
        <Button type="submit" disabled={submitting} className="px-8 py-2">
          {submitting ? "Submitting" : "Submit Form"}
        </Button>
      </div>
    </form>
  )
}







