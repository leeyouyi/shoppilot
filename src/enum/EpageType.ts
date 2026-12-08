enum EpageType {
  首頁 = 'home',
  編輯 = 'edit',
  新增 = 'add',
  查看 = 'detail',
}

export const pageTypeTrans = {
  [EpageType.首頁]: '首頁',
  [EpageType.編輯]: '編輯',
  [EpageType.新增]: '新增',
  [EpageType.查看]: '查看',
};

export const pageTitle = (pageType: EpageType, title = ''): string => {
  switch (pageType) {
    case EpageType.首頁:
      return title;
    case EpageType.編輯:
      return `${title}(編輯)`;
    case EpageType.新增:
      return `${title}(新增)`;
    case EpageType.查看:
      return `${title}(查看)`;
    default:
      return '';
  }
};

/** icon for 新增/編輯/查看 */
export const pageIconClass = (pageType: EpageType): string => {
  switch (pageType) {
    case EpageType.編輯:
      return `icon-Write`;
    case EpageType.新增:
      return `icon-file-add`;
    case EpageType.查看:
    default:
      return `icon-search-form`;
  }
};

export default EpageType;
