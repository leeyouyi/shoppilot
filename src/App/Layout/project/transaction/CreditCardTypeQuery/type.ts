import {
  IgetOrderDetails,
  IgetOrderList,
} from 'features/api/transactionApi/type';
import { Imaster } from './init';

export interface MasterForm {
  master: Imaster;
  reportShow: boolean;
}

export interface DetailForm {
  detail: IgetOrderList[];
}

export interface RowForm {
  rowDetail: IgetOrderDetails;
  rowIdx: number;
  rowOrdersDesc: string;
}
