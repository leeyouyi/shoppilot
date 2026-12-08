import { UseFormReturn } from "react-hook-form";
import { QueryLoginRecordForm } from "../init";

export interface ResultSecionProps {
  formReturn: UseFormReturn<QueryLoginRecordForm>;
  handleSearch: (
    page?: number,
    pageSize?: number
  ) => (input: QueryLoginRecordForm) => void;
}
