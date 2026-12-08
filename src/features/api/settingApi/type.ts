export interface IsystemLoginRecord {
  startDate: string;
  endDate: string;
}
export interface IResSystemLoginRecord {
  loginTime: Date | null;
  device: string;
  ip: string;
  loginStatus: string;
  memberId: string;
  userId: string;
}
