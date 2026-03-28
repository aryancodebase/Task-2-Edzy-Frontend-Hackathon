import { useNavigate } from "react-router-dom";
import { useFormData } from "../context/FormContext";
import { useState } from "react";

export default function Review() {
  const { data } = useFormData();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    console.log("FINAL DATA:", data);

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-green-600">
          🎉 Enrollment Successful!
        </h1>

        <pre className="text-left mt-4 bg-gray-100 p-4 rounded text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Review Your Details</h1>

      {/* STEP 1 */}
      <div className="border p-4 rounded">
        <div className="flex justify-between">
          <h2 className="font-semibold">Student Details</h2>
          <button onClick={() => navigate("/")}>Edit</button>
        </div>

        <p>Name: {data.fullName}</p>
        <p>Email: {data.email}</p>
        <p>Mobile: {data.mobile}</p>
        <p>Class: {data.class}</p>
        <p>Board: {data.board}</p>
        <p>Language: {data.language}</p>
      </div>

      {/* STEP 2 */}
      <div className="border p-4 rounded">
        <div className="flex justify-between">
          <h2 className="font-semibold">Academic Details</h2>
          <button onClick={() => navigate("/step-2")}>Edit</button>
        </div>

        <p>Subjects: {data.subjects?.join(", ")}</p>
        <p>Goal: {data.goal}</p>
        <p>Study Hours: {data.studyHours}</p>
        <p>Scholarship: {data.scholarship ? "Yes" : "No"}</p>

        {data.scholarship && (
          <>
            <p>Percentage: {data.percentage}</p>
            <p>Achievements: {data.achievements}</p>
          </>
        )}
      </div>

      {/* STEP 3 */}
      <div className="border p-4 rounded">
        <div className="flex justify-between">
          <h2 className="font-semibold">Address & Guardian</h2>
          <button onClick={() => navigate("/step-3")}>Edit</button>
        </div>

        <p>PIN: {data.pin}</p>
        <p>State: {data.state}</p>
        <p>City: {data.city}</p>
        <p>Address: {data.address}</p>

        <p>Guardian: {data.guardianName}</p>
        <p>Guardian Mobile: {data.guardianMobile}</p>

        <p>Plan: {data.paymentPlan}</p>
        <p>Mode: {data.paymentMode}</p>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-black text-white py-2 rounded"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}