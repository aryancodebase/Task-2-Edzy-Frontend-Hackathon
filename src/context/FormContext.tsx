import { createContext, useContext, useState } from "react";

type FormData = {
  fullName?: string;
  email?: string;
  mobile?: string;
  class?: string;
  board?: string;
  language?: string;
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