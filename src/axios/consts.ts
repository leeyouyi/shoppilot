import axios, { AxiosResponse } from 'axios';
import { HOST_API, USE_MOCK } from 'config';
import { mockAdapter } from 'mock/transport';
import { isArray, isBlob, isObject } from 'ui-kit/consts';
import { Iobject } from 'ui-kit/type';

// #region axios setting
export const instance = axios.create({
  withCredentials: true,
  baseURL: HOST_API,
  headers: { 'Content-Type': 'application/json' },
  timeout: 900000,
  ...(USE_MOCK && { adapter: mockAdapter }),
});
// #region axios setting

/** 下載 api blob  */
export const blobDownload = (
  response: AxiosResponse<Blob>,
  // enqueueSnackbar: ProviderContext['enqueueSnackbar'],
  _fileName?: string,
) => {
  // { responseType: "blob" }
  // Access-Control-Expose-Headers : Content-Disposition, msg
  let fileName = _fileName || '';
  if (!fileName) {
    if (!response.headers['content-disposition']) {
      const msgObj = response.headers.msg;
      if (msgObj) {
        try {
          // const res = JSON.parse(decodeURIComponent(msgObj));
          // enqueueSnackbar(res.msg);
        } catch (e) {
          //
          // enqueueSnackbar('系統忙碌中，請稍後再試...');
        }
      }
      return;
    }
    fileName = response.headers['content-disposition']
      .split('=')[1]
      .split(';')[0]
      .replace(/"/g, '');
  }

  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(new Blob([response.data]));
  link.setAttribute('download', decodeURIComponent(fileName)); // or any other extension
  document.body.appendChild(link);
  link.click();
  window.URL.revokeObjectURL(link.href);
};

/** 物件轉成 formData */
export const objToFormData = (data: Iobject) => {
  const formData = new FormData();
  Object.keys(data).forEach((obj) => {
    const temp = data[obj];
    formData.append(
      obj,
      isArray(temp) || (isObject(temp) && !isBlob(temp))
        ? JSON.stringify(temp)
        : (temp as string | Blob),
    );
  });
  return formData;
};

// export default instance;
