// #region Common/AddCustomerServiceQuestion
export enum EnumCustomerService {
  /** 商店代號 */
  merchantAccount = "merchantAccount",
  /** 統一編號 */
  taxIdNumber = "taxIdNumber",
  /** 回報人姓名 */
  name = "name",
  /** 聯絡電話 */
  contactPhoneNo = "contactPhoneNo",
  /** email */
  email = "email",
  /** 問題類別Id(呼叫GetCustomerServiceQuestionMenu取得Id) */
  questionTypeId = "questionTypeId",
  /** 問題主旨 */
  subject = "subject",
  /** 問題描述 */
  description = "description",
}
