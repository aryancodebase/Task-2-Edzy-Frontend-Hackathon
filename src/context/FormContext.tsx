import { createContext, useContext, useState } from "react";

type FormData = {
  // Step 1
  fullName?: string;
  email?: string;
  mobile?: string;
  class?: "9" | "10" | "11" | "12";
  board?: "CBSE" | "ICSE" | "State Board";
  language?: "English" | "Hindi" | "Hinglish";

  // Step 2
  subjects?: string[];
  goal?: "Board Excellence" | "Concept Mastery" | "Competitive Prep";
  studyHours?: number;
  scholarship?: boolean;
  percentage?: number;
  achievements?: string;

  // Step 3
  pin?: string;
  state?: string;
  city?: string;
  address?: string;
  guardianName?: string;
  guardianMobile?: string;
  paymentPlan?: "Quarterly" | "Half-Yearly" | "Annual";
  paymentMode?: "UPI" | "Card" | "NetBanking";
};

type FormContextType = {
  data: FormData;
  updateData: (values: Partial<FormData>) => void;
};

const FormContext = createContext<FormContextType | null>(null);

export const FormProvider = ({ children }: any) => {
  const [data, setData] = useState<FormData>({});

  const updateData = (values: Partial<FormData>) => {
    setData((prev) => ({ ...prev, ...values }));
  };

  return (
    <FormContext.Provider value={{ data, updateData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormData = () => {
  const context = useContext(FormContext);
  if (!context) throw new Error("Use inside provider");
  return context;
};
