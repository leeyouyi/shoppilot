import {
  ForwardedRef,
  forwardRef,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import Dropzone, { DropzoneProps } from "react-dropzone";
import HelperText from "ui-kit/Form/HelperText";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import { classCombine, toCurrency } from "ui-kit/consts";
import { ButtonGroup, FormGroup } from "react-bootstrap";
import Button, { ButtonProps } from "ui-kit/Button";
import { VerifyProps } from "ui-kit/type";
import ButtonVariantEnum from "ui-kit/Button/enum";
import DivSX from "ui-kit/@emotion/DivSX";

export interface DropFileUploadProps
  extends VerifyProps,
    Omit<ButtonProps, "value" | "onChange"> {
  required?: boolean;
  name: string;
  value: File[];
  onChange: ({ name, value }: { name: string; value: File[] }) => void;
  /** input file accept */
  accept?: DropzoneProps["accept"];
  /** 說明區塊 */
  children: ReactNode;
  /** 最大長度 */
  maxLength?: number;
  /** 單一最大容量 */
  maxSize?: number;
  /** 多選 */
  multiple?: DropzoneProps["multiple"];
}

const DropFileUpload = forwardRef(
  (
    props: DropFileUploadProps,
    ref: ForwardedRef<HTMLInputElement>
  ): JSX.Element => {
    const {
      name,
      value = [],
      required,
      accept,
      multiple,
      onChange,
      children,
      error,
      helperText,
      verifyBeforeChange = false,
      onMsgChange,
      maxLength = 5,
      maxSize,
      onClick,
      ...other
    } = props;

    const [message, setMessage] = useState("");
    const [firstVerify, setFirstVerify] = useState(verifyBeforeChange);
    const localRef = useRef<HTMLInputElement | null>(null);

    // 外部更新 verifyBeforeChange 時，同部內部 state
    useEffect(() => {
      setFirstVerify(verifyBeforeChange);
    }, [verifyBeforeChange]);

    useEffect(() => {
      // 始設畫面預設不 verify , 除非 verifyBeforeChange = true
      if (!firstVerify) {
        setMessage("");
        return;
      }

      // required
      if (required && !value.length) {
        setMessage(FormVerify[FormVerifyEnum.必填][FormVerifyEnum.必填]);
        return;
      }

      // 先前檢驗都 pass
      setMessage("");
    }, [value, firstVerify]);

    // 外部更新 value 時，同部內部 state
    // useEffect(() => {
    //   console.log('change', value);
    //   setFiles(value);
    // }, [value]);

    // message 變化時，觸發 onMsgChange
    useEffect(() => {
      if (onMsgChange) onMsgChange({ name, value: message });
    }, [message]);

    /** 選擇檔案 event */
    const handleDrop = (file: File[]) => {
      setFirstVerify(true);
      let fileTemp = file;

      // 1. 最大長度檢核
      if (maxLength) {
        const temp = value.length + file.length;
        if (temp > maxLength) {
          const msg = `最多可上傳 ${maxLength} 個檔案。`;
          setMessage(msg);

          // 可以再增加的數量
          const canAddAmount = maxLength - value.length;
          if (canAddAmount === 0) return;
          fileTemp = fileTemp.filter((_, idx) => idx < canAddAmount);
        }
      }
      // 2. 副檔名檢核 <Dropzone /> 已有做
      // 3. 單一檔案容量檢核
      if (maxSize) {
        let isPass = true;
        fileTemp.forEach((obj) => {
          if (!isPass) return;
          isPass = obj.size <= maxSize;
        });

        if (!isPass) {
          const msg = `檔案容量請小於 ${toCurrency(1)(maxSize / 2 ** 20)} MB。`;
          setMessage(msg);
          return;
        }
      }
      onChange({ name, value: [...value, ...(fileTemp || [])] });
    };

    const handleDelete = (idx: number) => {
      setFirstVerify(true);

      const temp = value.filter((_, i) => i !== idx);
      onChange({ name, value: temp });
    };

    const getIconClass = (file: File) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      switch (extension) {
        case "jpg":
        case "png":
        case "jpeg":
          return "image";
        case "xlsx":
        case "xls":
          return "xls";
        case "pdf":
          return "pdf";
        case "docx":
        case "doc":
        default:
          return "";
      }
    };

    const localError = message.length > 0 || error;
    const localHelperText = message || helperText;
    return (
      <FormGroup>
        <Dropzone
          onDrop={(acceptedFiles) => handleDrop(acceptedFiles)}
          {...{ multiple, accept }}
        >
          {({ getRootProps, getInputProps, isDragActive }) => {
            return (
              <div {...getRootProps()}>
                <input
                  {...getInputProps({
                    value: "",
                    ref: (ele) => {
                      if (ref) {
                        if (typeof ref === "function") ref(ele);
                        // eslint-disable-next-line no-param-reassign
                        else ref.current = ele;
                      }
                      localRef.current = ele;
                    },
                  })}
                />
                {isDragActive ? (
                  <DivSX
                    sx={{
                      backgroundColor: "#999",
                      borderRadius: "5px",
                      color: "#fff",
                      height: "150px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <span>檔案上傳區</span>
                  </DivSX>
                ) : (
                  <ul className="inline-block mb10">
                    <li>
                      <Button
                        className="btn-file"
                        startIcon={<i className="icon-plus" />}
                        onClick={(e) => {
                          localRef.current?.click();
                          if (onClick) onClick(e);
                        }}
                        {...other}
                      >
                        新增附件
                      </Button>
                    </li>
                    <li className="mt5 text-muted">{children}</li>
                  </ul>
                )}
                <HelperText error={localError} helperText={localHelperText} />
              </div>
            );
          }}
        </Dropzone>
        {!!value.length &&
          value.map((file, idx) => (
            <ButtonGroup
              key={file.name}
              className={classCombine("mt0", "up-file", getIconClass(file))}
            >
              <Button className="btn file" variant={ButtonVariantEnum.none}>
                <p>{file.name}</p>
                <small>
                  檔案大小:
                  {file.size >= 2 ** 20
                    ? ` ${toCurrency(1)(file.size / 2 ** 20)} MB`
                    : ` ${toCurrency(1)(file.size / 2 ** 10)} KB`}
                </small>
              </Button>
              <button
                type="button"
                className="i-close"
                onClick={() => handleDelete(idx)}
              >
                <i className="icon-cross" />
              </button>
            </ButtonGroup>
          ))}
      </FormGroup>
    );
  }
);

export default DropFileUpload;
