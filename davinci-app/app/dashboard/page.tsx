import PromptInput from "@/components/prompt-input";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center text-center items-center w-full">
      <h1 className="font-serif text-4xl">What are you learning today???</h1>
      <PromptInput />
    </div>
  )
}