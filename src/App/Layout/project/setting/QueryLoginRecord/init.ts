import { subDays } from "date-fns";
import { PageProps } from 'components/Pagination/type';
import { initPageObj } from 'components/Table/consts';
import { FieldPath } from 'react-hook-form';

export enum EnumMaster {
  startDate = 'startDate',
  endDate = 'endDate',
  /** 目前頁數 */
  page = 'page',
  /** 每頁筆數 */
  pageSize = 'pageSize',
  /** 總筆數 */
  totalCount = 'totalCount',
}

export interface Imaster extends PageProps {
  [EnumMaster.startDate]: Date | null;
  [EnumMaster.endDate]: Date | null;
}

export const useInitMaster = (): Imaster => ({
  [EnumMaster.startDate]: subDays(new Date(), 29),
  [EnumMaster.endDate]: new Date(),
  ...initPageObj,
});

export enum EnumDetail {
  id = 'id',
  loginTime = 'loginTime',
  device = 'device',
  ip = 'ip',
  loginStatus = 'loginStatus',
  memberId = 'memberId',
  userId = 'userId',
}

export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.loginTime]: Date | null;
  [EnumDetail.device]: string;
  [EnumDetail.ip]: string;
  [EnumDetail.loginStatus]: string;
  [EnumDetail.memberId]: string;
  [EnumDetail.userId]: string;
}

export const useInitDetail = (): Idetail[] => [];

export interface QueryLoginRecordForm {
  master: Imaster;
  detail: Idetail[];
}

export const nameMaster = (
  field: EnumMaster,
): FieldPath<QueryLoginRecordForm> => `master.${field}`;
