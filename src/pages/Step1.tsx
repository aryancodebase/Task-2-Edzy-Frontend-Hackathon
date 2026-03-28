import { useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { step1Schema } from "../schemas/step1.schema";
import type { Step1FormData } from "../schemas/step1.schema";
import { useFormData } from "../context/FormContext";

export default function Step1() {
  const navigate = useNavigate();
  const { data, updateData } = useFormData();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Step1FormData>({
    resolver: zodResolver(step1Schema),
    mode: "onChange",
    defaultValues: data as Step1FormData,
  });

  const onSubmit: SubmitHandler<Step1FormData> = (values) => {
    updateData(values);
    navigate("/step-2");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Student Details</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          placeholder="Full Name"
          {...register("fullName")}
          className="w-full border p-2"
        />
        <p className="text-red-500">{errors.fullName?.message}</p>

        <input
          placeholder="Email"
          {...register("email")}
          className="w-full border p-2"
        />
        <p className="text-red-500">{errors.email?.message}</p>

        <input
          placeholder="Mobile (+91)"
          {...register("mobile")}
          className="w-full border p-2"
        />
        <p className="text-red-500">{errors.mobile?.message}</p>

        <select {...register("class")} className="w-full border p-2">
          <option value="">Select Class</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
        </select>

        <select {...register("board")} className="w-full border p-2">
          <option value="">Select Board</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="State Board">State Board</option>
        </select>

        <select {...register("language")} className="w-full border p-2">
          <option value="">Preferred Language</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Hinglish">Hinglish</option>
        </select>

        <button
          type="submit"
          disabled={!isValid}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </form>
    </div>
  );
}
