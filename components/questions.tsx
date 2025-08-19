"use client";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"

interface QuestionData {
  id: string,
  title: string,
  description?: string,
  type: 'text' | 'number' | 'date' | 'select',
  options?: string[]
}

interface QuestionProps {
  question: QuestionData
  value: string
  onChange: (value: string) => void
}

export function Question({ question, value, onChange }: QuestionProps) {

  const renderInputComponent = () => {
    switch (question.type) {
      case "text":
        return (
          <Input
            value={value}
            type="text"
            placeholder="Enter your answer"
            required
            className="w-full"
            onChange={(e) => onChange(e.target.value)}
          />
        )
      case "number":
        return (
          <Input
            value={value}
            type="number"
            placeholder="Enter your number"
            required
            className="w-full"
            onChange={(e) => onChange(e.target.value)}
          />
        )

      case "date":
        return (
          <Input
            value={value}
            type="date"
            required
            className="w-full"
            onChange={(e) => onChange(e.target.value)}
          />
        )
      case "select":
        return (
          <Select value={value} onValueChange={onChange} required>
            <SelectTrigger className='w-full'>
              <SelectValue placeholder="select an option" />
            </SelectTrigger>
            <SelectContent>
              {question.options?.map(option => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {question.title}
        </CardTitle>
        {question.description && <p className="text-sm text-muted-forground">{question.description}</p>}
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label className="sr-only">
            {question.title}
          </Label>
          {renderInputComponent()}
        </div>
      </CardContent>
    </Card>
  )
}