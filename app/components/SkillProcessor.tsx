"use client";

import { useState } from "react";
import { ProcessedSkills } from "../page";

interface SkillProcessorProps {
  onProcess: (results: ProcessedSkills) => void;
}

export function SkillProcessor({ onProcess }: SkillProcessorProps) {
  const [masterSkills, setMasterSkills] = useState("");
  const [passedSkills, setPassedSkills] = useState("");
  const [failedSkills, setFailedSkills] = useState("");

  const processSkills = () => {
    const master = masterSkills
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const passed = passedSkills
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const failed = failedSkills
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const passedSet = new Set(passed.map(s => s.toLowerCase()));
    const failedSet = new Set(failed.map(s => s.toLowerCase()));

    const passedSorted = passed.sort((a, b) => a.localeCompare(b));
    const failedSorted = failed.sort((a, b) => a.localeCompare(b));

    const untested = master
      .filter((skill) => {
        const skillLower = skill.toLowerCase();
        return !passedSet.has(skillLower) && !failedSet.has(skillLower);
      })
      .sort((a, b) => a.localeCompare(b));

    const recommendations = [...failedSorted, ...untested];

    onProcess({
      passed: passedSorted,
      failed: failedSorted,
      untested,
      recommendations,
    });
  };

  const loadSampleData = () => {
    setMasterSkills(
      "Reading Comprehension\nMathematical Reasoning\nCritical Thinking\nWritten Communication\nOral Communication\nProblem Solving\nData Analysis\nTeamwork\nTime Management\nResearch Skills\nCreative Thinking\nDigital Literacy\nScientific Method\nHistorical Analysis\nStatistical Analysis"
    );
    setPassedSkills(
      "Reading Comprehension\nWritten Communication\nTeamwork\nDigital Literacy\nTime Management"
    );
    setFailedSkills("Mathematical Reasoning\nData Analysis\nStatistical Analysis");
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Input Skill Data
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Master Skills List
            <span className="text-gray-500 text-xs ml-2">
              (comma or newline separated)
            </span>
          </label>
          <textarea
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            placeholder="Enter all available skills..."
            value={masterSkills}
            onChange={(e) => setMasterSkills(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Passed Skills
            <span className="text-gray-500 text-xs ml-2">
              (comma or newline separated)
            </span>
          </label>
          <textarea
            className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            placeholder="Enter skills student has passed..."
            value={passedSkills}
            onChange={(e) => setPassedSkills(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Failed Skills
            <span className="text-gray-500 text-xs ml-2">
              (comma or newline separated)
            </span>
          </label>
          <textarea
            className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            placeholder="Enter skills student has failed..."
            value={failedSkills}
            onChange={(e) => setFailedSkills(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={processSkills}
            className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Process Skills
          </button>
          <button
            onClick={loadSampleData}
            className="bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
          >
            Load Sample
          </button>
        </div>
      </div>
    </div>
  );
}
