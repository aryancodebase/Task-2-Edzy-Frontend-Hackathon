import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { step2Schema } from "../schemas/step2.schema";
import type { Step2FormData } from "../schemas/step2.schema";

import { useFormData } from "../context/FormContext";
import { SUBJECTS_BY_CLASS } from "../constants/subjects";

export default function Step2() {
  const navigate = useNavigate();
  const { data, updateData } = useFormData();

  const subjectsList = SUBJECTS_BY_CLASS[data.class || "9"];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      subjects: [],
      scholarship: false,
    },
  });

  const scholarship = watch("scholarship");
  const selectedSubjects = watch("subjects") || [];

  const toggleSubject = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      setValue(
        "subjects",
        selectedSubjects.filter((s) => s !== subject)
      );
    } else {
      setValue("subjects", [...selectedSubjects, subject]);
    }
  };

  const onSubmit = (values: Step2FormData) => {
    updateData(values);
    navigate("/step-3");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Academic Details</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Subjects */}
        <div>
          <p className="font-medium mb-2">Select Subjects</p>
          <div className="flex flex-wrap gap-2">
            {subjectsList.map((sub) => (
              <button
                type="button"
                key={sub}
                onClick={() => toggleSubject(sub)}
                className={`px-3 py-1 border rounded ${
                  selectedSubjects.includes(sub)
                    ? "bg-black text-white"
                    : ""
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
          <p className="text-red-500">{errors.subjects?.message}</p>
        </div>

        {/* Goal */}
        <select {...register("goal")} className="w-full border p-2">
          <option value="">Select Goal</option>
          <option value="Board Excellence">Board Excellence</option>
          <option value="Concept Mastery">Concept Mastery</option>
          <option value="Competitive Prep">Competitive Prep</option>
        </select>

        {/* Study Hours */}
        <input
          type="number"
          placeholder="Weekly Study Hours"
          {...register("studyHours", { valueAsNumber: true })}
          className="w-full border p-2"
        />

        {/* Scholarship */}
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("scholarship")} />
          Apply for Scholarship?
        </label>

        {/* Conditional Fields */}
        {scholarship && (
          <>
            <input
              type="number"
              placeholder="Last Exam %"
              {...register("percentage", { valueAsNumber: true })}
              className="w-full border p-2"
            />

            <textarea
              placeholder="Achievements"
              {...register("achievements")}
              className="w-full border p-2"
            />
          </>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="border px-4 py-2"
          >
            Back
          </button>

          <button
            type="submit"
            className="bg-black text-white px-4 py-2"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}