/** Merchant */
enum EmerchantApiUrl {
  /** 取得登入的使用者資訊 */
  E19 = "/GetUserInfo",
  /** 新增使用者時產生驗證碼 */
  E29 = "/AddUser",
  /** 刪除使用者 */
  E30 = "/DeleteUser",
  /** 編輯使用者 */
  E31 = "/EditUser",
  /** 查詢使用者設定 */
  E32 = "/GetUserSetting",
  /** 設定使用者身份 */
  E33 = "/SetUserRole",
  /** 檢核商店代號及使用者代號是否有重覆 */
  E35 = "/CheckDuplicateUserId",
  /** 查詢使用者清單 */
  E36 = "/QueryUserAuthList",
  /** 權限查詢 */
  E37 = "/QueryPermissions",
  /** 取得使用者功能選單(For 新增或編輯權限) */
  E38 = "/GetUserMenu",
  /** 依照角色取得功能選單(For 新增或編輯權限) */
  E39 = "/GetMenuByRoleId",
  /** 儲存權限設定 */
  E40 = "/SavePermissionSetting",
  /** 儲存使用者設定 */
  E41 = "/SaveUserSetting",
  /** 取得此統編下所有的商店代號 */
  E42 = "/GetAllMemberIds",
  /** 確認新增使用者 */
  E46 = "/ConfirmAddUser",
  /** 檢查使用者輸入的驗證碼 */
  E47 = "/CheckVerificationCode",
  //  /CheckVerificationCode
}

export default EmerchantApiUrl;
