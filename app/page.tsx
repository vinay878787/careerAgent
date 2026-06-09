"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const updateTypes = [
  "Skill update",
  "Amazing feature",
  "Career update",
  "Project update",
  "Achievement",
  "Certification",
];

const destinations = [
  {
    id: "resume",
    label: "Resume",
    description: "Generate a fresh resume and upload it to Google Drive.",
  },
  {
    id: "github",
    label: "GitHub",
    description: "Prepare a profile or repository update.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "Draft a polished career post or profile update.",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    description: "Update the project section when portfolio code is present.",
  },
];

const examplePrompts = [
  "Built a faster resume parser with better skill extraction.",
  "Completed an AWS certification and added two cloud projects.",
  "Shipped a dashboard feature that reduced reporting time.",
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [selectedType, setSelectedType] = useState(updateTypes[0]);
  const [selectedDestinations, setSelectedDestinations] = useState(["resume", "linkedin"]);
  const [generatedSummary, setGeneratedSummary] = useState("");

  const selectedDestinationLabels = useMemo(
    () =>
      destinations
        .filter((destination) => selectedDestinations.includes(destination.id))
        .map((destination) => destination.label),
    [selectedDestinations]
  );

  function toggleDestination(destinationId: string) {
    setSelectedDestinations((current) =>
      current.includes(destinationId)
        ? current.filter((id) => id !== destinationId)
        : [...current, destinationId]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || selectedDestinationLabels.length === 0) {
      setGeneratedSummary("");
      return;
    }

    setGeneratedSummary(
      `${selectedType} ready for ${selectedDestinationLabels.join(", ")}: ${trimmedMessage}`
    );
  }

  return (
    <main className="flex min-h-dvh bg-neutral-950 text-neutral-100">
      <section className="mx-auto flex w-full max-w-5xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-sm font-medium text-emerald-300">CareerAgent</p>
            <h1 className="mt-1 text-2xl font-semibold text-white">Career update assistant</h1>
          </div>
          <div className="hidden rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-neutral-300 sm:block">
            No history
          </div>
        </header>

        <div className="flex flex-1 flex-col justify-end gap-6 py-8">
          <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-5">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/20">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-emerald-400 text-sm font-bold text-neutral-950">
                  CA
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">What changed in your career?</h2>
                  <p className="mt-2 text-sm leading-6 text-neutral-300">
                    Skills, shipped features, career moves, projects, achievements, and
                    certifications.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {examplePrompts.map((prompt) => (
                <Button
                  className="min-h-24 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-left text-sm leading-5 text-neutral-300 transition hover:border-emerald-300/60 hover:bg-emerald-300/10"
                  key={prompt}
                  onClick={() => setMessage(prompt)}
                  type="button"
                  variant="secondary"
                >
                  {prompt}
                </Button>
              ))}
            </div>

            {generatedSummary ? (
              <div className="rounded-lg border border-emerald-300/30 bg-emerald-300/10 p-4 text-sm leading-6 text-emerald-50">
                {generatedSummary}
              </div>
            ) : null}
          </section>

          <form
            className="mx-auto w-full max-w-3xl rounded-lg border border-white/10 bg-neutral-900 p-3 shadow-2xl shadow-black/30"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
              {updateTypes.map((type) => {
                const isSelected = selectedType === type;

                return (
                  <Button
                    aria-pressed={isSelected}
                    className={cn(
                      "px-3 py-2",
                      isSelected
                        ? "bg-emerald-300 text-neutral-950 hover:bg-emerald-200"
                        : "bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white"
                    )}
                    key={type}
                    onClick={() => setSelectedType(type)}
                    type="button"
                    variant={isSelected ? "default" : "ghost"}
                  >
                    {type}
                  </Button>
                );
              })}
            </div>

            <label className="sr-only" htmlFor="career-update">
              Career update
            </label>
            <Textarea
              className="min-h-28 w-full resize-none bg-transparent px-2 py-4 text-base leading-7 text-white outline-none placeholder:text-neutral-500"
              id="career-update"
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Share a skill update, feature you built, project win, achievement, certification, or career milestone..."
              value={message}
            />

            <div className="flex flex-col gap-4 border-t border-white/10 pt-3 lg:flex-row lg:items-end lg:justify-between">
              <fieldset className="grid gap-2 sm:grid-cols-2">
                <legend className="sr-only">Update destinations</legend>
                {destinations.map((destination) => {
                  const checked = selectedDestinations.includes(destination.id);

                  return (
                    <label
                      className="flex cursor-pointer gap-3 rounded-md border border-white/10 bg-white/[0.03] p-3 transition hover:border-white/20 hover:bg-white/[0.06]"
                      htmlFor={destination.id}
                      key={destination.id}
                    >
                      <Checkbox
                        checked={checked}
                        className="mt-1 size-4 accent-emerald-300"
                        id={destination.id}
                        onChange={() => toggleDestination(destination.id)}
                      />
                      <span>
                        <span className="block text-sm font-medium text-white">
                          {destination.label}
                        </span>
                        <span className="mt-1 block max-w-64 text-xs leading-5 text-neutral-400">
                          {destination.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              <Button
                className="h-11 shrink-0 rounded-md bg-emerald-300 px-5 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-400"
                disabled={!message.trim() || selectedDestinations.length === 0}
                type="submit"
              >
                Generate
              </Button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
