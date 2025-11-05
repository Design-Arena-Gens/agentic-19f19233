"use client";

import { ProcessedSkills } from "../page";

interface SkillResultsProps {
  results: ProcessedSkills;
}

export function SkillResults({ results }: SkillResultsProps) {
  const downloadJSON = () => {
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "skill-assessment-results.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadCSV = () => {
    const csv = [
      ["Category", "Skill"],
      ...results.passed.map((s) => ["Passed", s]),
      ...results.failed.map((s) => ["Failed", s]),
      ...results.untested.map((s) => ["Untested", s]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const dataBlob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "skill-assessment-results.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Assessment Results
        </h2>
        <div className="flex gap-2">
          <button
            onClick={downloadJSON}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Export JSON
          </button>
          <button
            onClick={downloadCSV}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="border-l-4 border-green-500 pl-4">
          <h3 className="text-lg font-semibold text-green-700 mb-2">
            Passed Skills ({results.passed.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {results.passed.length > 0 ? (
              results.passed.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-gray-500 italic">No skills passed</span>
            )}
          </div>
        </div>

        <div className="border-l-4 border-red-500 pl-4">
          <h3 className="text-lg font-semibold text-red-700 mb-2">
            Failed Skills ({results.failed.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {results.failed.length > 0 ? (
              results.failed.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-gray-500 italic">No skills failed</span>
            )}
          </div>
        </div>

        <div className="border-l-4 border-gray-400 pl-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Untested Skills ({results.untested.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {results.untested.length > 0 ? (
              results.untested.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-gray-500 italic">No untested skills</span>
            )}
          </div>
        </div>

        <div className="border-l-4 border-indigo-500 pl-4 bg-indigo-50 p-4 rounded-r-lg">
          <h3 className="text-lg font-semibold text-indigo-700 mb-2">
            Recommended for Testing ({results.recommendations.length})
          </h3>
          <p className="text-sm text-indigo-600 mb-3">
            Priority order: Failed skills first, then untested skills (alphabetical)
          </p>
          <div className="flex flex-wrap gap-2">
            {results.recommendations.map((skill, idx) => {
              const isFailed = results.failed.includes(skill);
              return (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    isFailed
                      ? "bg-orange-100 text-orange-800 border border-orange-300"
                      : "bg-indigo-100 text-indigo-800"
                  }`}
                >
                  {isFailed && "🔴 "}
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">Summary Statistics</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Total Skills:</span>
            <span className="ml-2 font-semibold">
              {results.passed.length + results.failed.length + results.untested.length}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Pass Rate:</span>
            <span className="ml-2 font-semibold">
              {results.passed.length + results.failed.length > 0
                ? Math.round(
                    (results.passed.length /
                      (results.passed.length + results.failed.length)) *
                      100
                  )
                : 0}
              %
            </span>
          </div>
          <div>
            <span className="text-gray-600">Skills Tested:</span>
            <span className="ml-2 font-semibold">
              {results.passed.length + results.failed.length}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Remaining:</span>
            <span className="ml-2 font-semibold">{results.untested.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
