import { FieldPath, UseFormReturn } from "react-hook-form";
import {
  EnumSubmitType,
  EnumTransPwd,
  RefundTransactionForm,
} from "../../init";

export const nameMaster = (
  field: EnumTransPwd
): FieldPath<RefundTransactionForm> => `transPwd.${field}`;

export interface RefundTransactionDialogProps {
  formReturn: UseFormReturn<RefundTransactionForm>;
  _show: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  onOkClick: () => void;
  _submitType: [
    EnumSubmitType,
    React.Dispatch<React.SetStateAction<EnumSubmitType>>
  ];
}
