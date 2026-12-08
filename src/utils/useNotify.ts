import { useAppDispatch } from 'store/hooks';
import { Iresponse } from 'axios/type';
import { notify, NotifyPayload } from 'features/notify/notifySlice';

export type IapiNotifyResponse<T> =
  | { apiSuccess: true; data: T; msg?: string }
  | { apiSuccess: false; data?: T; msg?: string };

export type IapiNotify = <T>(
  response?: Iresponse<T>,
  /** 成功時，是否 showNotify (default: true) */
  showSuccessNotify?: boolean,
  option?: NotifyPayload,
) => IapiNotifyResponse<T>;

const useNotify = () => {
  const dispatch = useAppDispatch();

  const showNotify = ({ ...props }: NotifyPayload) => {
    dispatch(
      notify({
        header: '系統訊息',
        type: 'success',
        autohide: true,
        delay: 3000,
        // onClose: () => {
        //   if (onClose) onClose();
        //   dispatch(closeNotify());
        // },
        ...props,
      }),
    );
  };

  const apiNotify: IapiNotify = (
    response,
    /** 成功時，是否 showNotify (default: true) */
    showSuccessNotify = true,
    notifyConfig = {},
  ) => {
    // api 未回傳時，直接給 { apiSuccess: false }
    if (!response) return { apiSuccess: false };

    const { status, data, msg } = response;
    const apiSuccess = status === 0;

    // !(成功 且 showSuccessNotify: false) => 不顯示 notify
    if (!(apiSuccess && !showSuccessNotify))
      showNotify({
        title: msg,
        type: status === 0 ? 'success' : 'failure',
        ...notifyConfig,
      });

    return { apiSuccess, data };
  };

  return { showNotify, apiNotify };
};

export default useNotify;
