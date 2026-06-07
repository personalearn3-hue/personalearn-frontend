import { useState } from "react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { FileUploader } from "../../components/teacher/FileUploader";

const SUBJECTS = ["Mathematics", "Physics", "Chemistry", "Biology", "Literature", "History"];
const GRADES = ["Primary", "JSS1-3", "SS1", "SS2", "SS3", "Tertiary"];

export function TeacherUpload() {
  const [subject, setSubject] = useState("Mathematics");
  const [grade, setGrade] = useState("SS2");

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <PageHeader
        title="Upload curriculum"
        subtitle="Drop your lesson materials in — we'll parse them into modules."
      />

      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 mb-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2.5 outline-none focus:border-orange-400 text-gray-900 dark:text-white"
            >
              {SUBJECTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Grade level
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2.5 outline-none focus:border-orange-400 text-gray-900 dark:text-white"
            >
              {GRADES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <FileUploader hint="PDF, DOCX, PPTX up to 50 MB. Multi-file supported." />

      <p className="mt-6 text-xs text-gray-500 text-center">
        Your files are processed securely. We never share materials with other educators.
      </p>
    </div>
  );
}
