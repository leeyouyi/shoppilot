import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { HOST_API, USE_MOCK } from 'config';
import { mockAdapter } from 'mock/transport';
import { useAppDispatch } from 'store/hooks';
import { closeLoading, showLoading } from 'features/common/commonSlice';
import { objToFormData } from './consts';
import {
  IaxiosParam,
  IblobAxios,
  IdoAxios,
  IdoAxiosReturn,
  MethodEnum,
} from './type';

let loadingFlag = true;
const useAxios = () => {
  const dispatch = useAppDispatch();

  // #region axios setting
  const instance = axios.create({
    withCredentials: true,
    baseURL: HOST_API,
    headers: { 'Content-Type': 'application/json' },
    timeout: 15 * 60 * 1000,
    ...(USE_MOCK && { adapter: mockAdapter }),
  });
  // #region axios setting

  // #region request 攔截器
  instance.interceptors.request.use(
    (config) => {
      if (loadingFlag) {
        dispatch(showLoading());
      }
      return config;
    },
    () => {
      if (loadingFlag) {
        dispatch(closeLoading());
      }
      // return Promise.reject(error);
    },
  );
  instance.interceptors.response.use(
    (response) => {
      if (loadingFlag) {
        dispatch(closeLoading());
      }
      return response;
    },
    async (error) => {
      return Promise.reject(error);
    },
  );
  // #endregion response 攔截器

  const doAxios: IdoAxios = (
    method,
    url,
    data,
    doLoading = true,
    config = {},
  ) => {
    loadingFlag = doLoading;
    switch (method) {
      case MethodEnum.post:
        return instance.post(url, data, config);
      case MethodEnum.get:
        return instance.get(url, {
          params: data,
          ...config,
          paramsSerializer: (params) => {
            let result = '';
            Object.keys(params).forEach((key) => {
              result += `${key}=${encodeURIComponent(params[key])}&`;
            });
            return result.substr(0, result.length - 1);
          },
        });
      case 'delete':
        return instance.delete(url, { params: data });
      case 'put':
        return instance.put(url, data);
      case 'patch':
        return instance.patch(url, data);
      default:
        return instance.get(url, { params: data });
    }
  };

  const formBlobAxios = <T = Blob>(
    url: IaxiosParam<T>['url'],
    data: Record<string, unknown>,
    config: IaxiosParam<T>['config'],
  ): Promise<AxiosResponse<T> | undefined> => {
    const { headers = {} } = config || {};
    const currentConfig: AxiosRequestConfig = {
      ...config,
      responseType: 'blob',
    };
    return instance.post(url, data, {
      ...currentConfig,
      headers: { ...headers, 'Content-Type': 'multipart/form-data' },
    });
  };

  const formAxios = <RequestT, ResponseT>(
    method: IaxiosParam<RequestT>['method'],
    url: IaxiosParam<RequestT>['url'],
    data: Record<string, unknown>,
    doLoading = true,
    config: IaxiosParam<RequestT>['config'] = {},
  ): IdoAxiosReturn<ResponseT> => {
    loadingFlag = doLoading;
    const { headers = {} } = config || {};
    return doAxios<FormData, ResponseT>(
      method,
      url,
      objToFormData(data),
      loadingFlag,
      {
        ...config,
        headers: { ...headers, 'Content-Type': 'multipart/form-data' },
      },
    );
  };

  const blobAxios: IblobAxios = (method, url, data, config = {}) => {
    const currentConfig: AxiosRequestConfig = {
      ...config,
      responseType: 'blob',
    };
    switch (method.toLowerCase()) {
      case MethodEnum.post:
        return instance.post(url, data, currentConfig);
      case MethodEnum.get:
        return instance.get(url, {
          params: data,
          ...currentConfig,
          paramsSerializer: (params) => {
            let result = '';
            Object.keys(params).forEach((key) => {
              result += `${key}=${encodeURIComponent(params[key])}&`;
            });
            return result.substr(0, result.length - 1);
          },
        });
      default:
        return instance.get(url, { params: data });
    }
  };

  return { doAxios, formAxios, blobAxios, formBlobAxios };
};

export default useAxios;
