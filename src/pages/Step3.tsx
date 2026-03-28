import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { step3Schema } from "../schemas/step3.schema";
import type { Step3FormData } from "../schemas/step3.schema";

import { useFormData } from "../context/FormContext";

export default function Step3() {
  const navigate = useNavigate();
  const { data, updateData } = useFormData();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step3FormData>({
    resolver: zodResolver(step3Schema),
  });

  const onSubmit = (values: Step3FormData) => {
    updateData(values);
    navigate("/review");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Address & Guardian Details
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* ADDRESS SECTION */}
        <div className="border p-4 rounded space-y-3">
          <h2 className="font-semibold">Address</h2>

          <input
            placeholder="PIN Code"
            {...register("pin")}
            className="w-full border p-2"
          />
          <p className="text-red-500">{errors.pin?.message}</p>

          <input
            placeholder="State"
            {...register("state")}
            className="w-full border p-2"
          />
          <p className="text-red-500">{errors.state?.message}</p>

          <input
            placeholder="City"
            {...register("city")}
            className="w-full border p-2"
          />
          <p className="text-red-500">{errors.city?.message}</p>

          <input
            placeholder="Address Line"
            {...register("address")}
            className="w-full border p-2"
          />
          <p className="text-red-500">{errors.address?.message}</p>
        </div>

        {/* GUARDIAN SECTION */}
        <div className="border p-4 rounded space-y-3">
          <h2 className="font-semibold">Guardian</h2>

          <input
            placeholder="Guardian Name"
            {...register("guardianName")}
            className="w-full border p-2"
          />
          <p className="text-red-500">
            {errors.guardianName?.message}
          </p>

          <input
            placeholder="Guardian Mobile"
            {...register("guardianMobile")}
            className="w-full border p-2"
          />
          <p className="text-red-500">
            {errors.guardianMobile?.message}
          </p>
        </div>

        {/* PAYMENT SECTION */}
        <div className="border p-4 rounded space-y-3">
          <h2 className="font-semibold">Payment</h2>

          <select {...register("paymentPlan")} className="w-full border p-2">
            <option value="">Select Plan</option>
            <option value="Quarterly">Quarterly</option>
            <option value="Half-Yearly">Half-Yearly</option>
            <option value="Annual">Annual</option>
          </select>

          <select {...register("paymentMode")} className="w-full border p-2">
            <option value="">Select Payment Mode</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="NetBanking">NetBanking</option>
          </select>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate("/step-2")}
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