import { useEffect } from "react";
import Input from "components/Input";
import { Col, Row } from "react-bootstrap";
import { getErrorHelperText } from "consts";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import useGetCityOpTrs from "hooks/common/useGetCityOpTrs";
import useGetPostCodeOpTrs from "hooks/common/useGetPostCodeOpTrs";
import {
  FieldError,
  Path,
  UseFormReturn,
  UnPackAsyncDefaultValues,
  FieldValues,
} from "react-hook-form";
import ReactSelect from "components/ReactSelect";
import { EnumAddress, Iaddress } from "./init";

interface AddressRowProps<T extends FieldValues> {
  required?: boolean;
  /** 設定 hook-form 的整個 return */
  formReturn: UseFormReturn<T>;
  /** address 物件 */
  data: Iaddress;
  // data: string;
  /** 將 address 欄位轉換成 hook-form 使用的 name */
  nameTransFunc: (field: EnumAddress) => Path<UnPackAsyncDefaultValues<T>>;
  /** errors 中的 address 物件 */
  errorsAddress:
    | Partial<Record<EnumAddress, FieldError | undefined>>
    | undefined;
}

/** 編輯地址 Row (郵遞區號、縣市、鄉鎮市及地址) */
const AddressRow = <T extends FieldValues>(props: AddressRowProps<T>) => {
  const { required, data, formReturn, nameTransFunc, errorsAddress } = props;
  const { control, register, setValue, watch, trigger, clearErrors } =
    formReturn;

  const cityOpTrs = useGetCityOpTrs();
  const postCodeOpTrs = useGetPostCodeOpTrs(data[EnumAddress.cityCode]);

  useEffect(() => {
    if (data[EnumAddress.cityCode])
      trigger(nameTransFunc(EnumAddress.cityCode));
    else clearErrors(nameTransFunc(EnumAddress.cityCode));
  }, [data[EnumAddress.cityCode]]);

  useEffect(() => {
    if (data[EnumAddress.townCode])
      trigger(nameTransFunc(EnumAddress.townCode));
    else clearErrors(nameTransFunc(EnumAddress.townCode));
  }, [data[EnumAddress.townCode]]);

  useEffect(() => {
    if (data[EnumAddress.address]) trigger(nameTransFunc(EnumAddress.address));
    else clearErrors(nameTransFunc(EnumAddress.address));
  }, [data[EnumAddress.address]]);

  return (
    <Row className="gap10">
      <Col md={2} sm={6}>
        <Input
          readOnly
          {...getErrorHelperText(errorsAddress?.[EnumAddress.zipCode])}
          {...register(nameTransFunc(EnumAddress.zipCode))}
        />
      </Col>
      <Col md={2} sm={6}>
        <ReactSelect
          {...getErrorHelperText(errorsAddress?.[EnumAddress.cityCode])}
          control={control}
          name={nameTransFunc(EnumAddress.cityCode)}
          rules={{
            ...(required ? FormVerify[FormVerifyEnum.必填] : {}),
            onChange: () => {
              setValue(nameTransFunc(EnumAddress.district), "" as never);
              setValue(nameTransFunc(EnumAddress.townCode), "" as never);
              setValue(nameTransFunc(EnumAddress.zipCode), "" as never);
            },
          }}
          value={data[EnumAddress.cityCode]}
          watchValue={() => {
            watch(nameTransFunc(EnumAddress.cityCode));
          }}
          options={cityOpTrs.options}
          onChange={(_: any, actionMeta: any) => {
            // 同步更新中文欄位
            setValue(
              nameTransFunc(EnumAddress.city),
              actionMeta.option?.label as never
            );
          }}
        />
      </Col>
      <div className="clearfix mb10 d-block d-md-none" />
      <Col md={2} sm={6}>
        <ReactSelect
          {...getErrorHelperText(errorsAddress?.[EnumAddress.townCode])}
          control={control}
          name={nameTransFunc(EnumAddress.townCode)}
          rules={{
            ...(required ? FormVerify[FormVerifyEnum.必填] : {}),
            onChange: (e: any) => {
              const zipCode = (postCodeOpTrs.transOption[e.target.value] || {})
                .mailCode;

              setValue(nameTransFunc(EnumAddress.zipCode), zipCode as never);
            },
          }}
          value={data[EnumAddress.townCode]}
          watchValue={() => watch(nameTransFunc(EnumAddress.townCode))}
          options={postCodeOpTrs.options}
          onChange={(_: any, actionMeta: any) => {
            // 同步更新中文欄位
            setValue(
              nameTransFunc(EnumAddress.district),
              actionMeta.option?.label as never
            );
          }}
        />
      </Col>
      <Col md={6} sm={6}>
        <Input
          {...getErrorHelperText(errorsAddress?.[EnumAddress.address])}
          {...register(nameTransFunc(EnumAddress.address), {
            ...(required ? FormVerify[FormVerifyEnum.必填] : {}),
          })}
        />
      </Col>
    </Row>
  );
};

export default AddressRow;
