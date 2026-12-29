"use client"

import { useState } from "react"

const answers = {
  "Run it": "Thanks. Running the migration on staging now.",
  "Skip it": "OK, I’ll leave the column alone and carry on with the tests.",
  "Say nothing": "No answer, so this question has expired. I have not run the migration.",
}
type Answer = keyof typeof answers

export function ConversationDemo() {
  const [answer, setAnswer] = useState<Answer | null>(null)
  return (
    <div className="mx-auto w-full max-w-2xl text-lg md:text-2xl md:leading-snug leading-snug">
      <div className="max-w-[88%] rounded-2xl rounded-tl-none bg-white text-ink p-5 md:p-7">
        <p className="font-extrabold">Data pipeline agent</p>
        <p className="mt-1">The migration drops one unused column on staging. Should I run it?</p>
      </div>
      {answer === null ? (
        <div className="mt-3 grid max-w-[88%] gap-2 sm:grid-cols-3" role="group" aria-label="Answer the agent">
          {(Object.keys(answers) as Answer[]).map((a) => (
            <button key={a} type="button" onClick={() => setAnswer(a)} className="rounded-2xl bg-white text-ink px-3 py-3 font-bold md:py-4 md:text-xl transition-colors hover:bg-ink hover:text-white">{a}</button>
          ))}
        </div>
      ) : (
        <div>
          {answer !== "Say nothing" && <p className="pop ml-auto mt-3 w-fit rounded-2xl rounded-tr-none bg-ink px-5 py-3 text-white">{answer}</p>}
          <p className="pop mt-3 w-fit max-w-[88%] rounded-2xl rounded-tl-none bg-white text-ink p-5" style={{ animationDelay: "350ms" }}>{answers[answer]}</p>
          <button type="button" onClick={() => setAnswer(null)} className="link mt-5 font-semibold">Try another answer</button>
        </div>
      )}
      <p aria-live="polite" className="sr-only">{answer ? answers[answer] : ""}</p>
      <p className="mt-5 text-base">An example. You are the person on WhatsApp.</p>
    </div>
  )
}
