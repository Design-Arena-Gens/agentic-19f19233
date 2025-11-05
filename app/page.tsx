"use client";

import { useState } from "react";
import { SkillProcessor } from "./components/SkillProcessor";
import { SkillResults } from "./components/SkillResults";

export interface ProcessedSkills {
  passed: string[];
  failed: string[];
  untested: string[];
  recommendations: string[];
}

export default function Home() {
  const [results, setResults] = useState<ProcessedSkills | null>(null);

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Student Skill Assessment Manager
          </h1>
          <p className="text-lg text-gray-600">
            Organize and categorize student skills for targeted recommendations
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkillProcessor onProcess={setResults} />
          {results && <SkillResults results={results} />}
        </div>
      </div>
    </main>
  );
}
