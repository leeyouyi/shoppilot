import  { ForwardedRef, forwardRef, useState } from 'react';
import { classCombine } from 'ui-kit/consts';
import Button from 'ui-kit/Button';
import DivSX, { DivSXProps } from 'ui-kit/@emotion/DivSX';

export type FileUploadProps = DivSXProps;

const FileUpload = forwardRef(
  (props: FileUploadProps, ref: ForwardedRef<HTMLInputElement>) => {
    const { className, children = '選擇檔案', onChange, ...other } = props;

    const [fileName, setFileName] = useState('');

    return (
      <DivSX className={classCombine('custom-file', className)} {...other}>
        <input
          ref={ref}
          type="file"
          className="custom-file-input"
          onChange={(e) => {
            const { files } = e.target;
            setFileName(files && files[0] ? files[0].name : '');
            if (onChange) onChange(e);
          }}
        />
        <label className="custom-file-label">{fileName}</label>
        <Button startIcon={<i className="icon-plus" />}>{children}</Button>
      </DivSX>
    );
  },
);

export default FileUpload;
