import Rim from "components/CfForm/Rim";
import Tabs from "components/Tabs";
import TitleIcon from "components/TitleIcon";
import { useEffect, useState } from "react";
import { TabContainer, TabContent, TabPane } from "react-bootstrap";
import {
  AnnouncementForm,
  columns,
  EnumTab,
  initPageObj,
  initTabs,
  useInitDetailAll,
  useInitDetailNotice,
  useInitDetailMaintain,
  Idetail,
  EnumDetail,
} from "./init";
import Table from "components/Table";
import { useForm } from "react-hook-form";
import { useGetSystemNotificationQuery } from "features/api/systemApi";
import { TableProps } from "components/Table/type";

const Announcement = () => {
  const { data: systemNotification, refetch } = useGetSystemNotificationQuery();
  const [activeKey, setActiveKey] = useState(EnumTab.all);
  const initdetaiAll = useInitDetailAll();
  const initdetailNotice = useInitDetailNotice();
  const initdetailMaintain = useInitDetailMaintain();

  const formReturn = useForm<AnnouncementForm>({
    defaultValues: {
      allMaster: initPageObj,
      allDetail: initdetaiAll,
      noticeMaster: initPageObj,
      noticeDetail: initdetailNotice,
      maintainMaster: initPageObj,
      maintainDetail: initdetailMaintain,
    },
  });
  const { watch, setValue } = formReturn;
  const allDetail = watch("allDetail");
  const noticeDetail = watch("noticeDetail");
  const maintainDetail = watch("maintainDetail");
  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    handleRefresh();
  }, []);

  useEffect(() => {
    if (systemNotification?.data) {
      const data = systemNotification.data.map((item) => {
        return {
          ...item,
          id: String(item.id),
          categoryName: item.category === "1" ? "維護" : "通知",
        };
      });
      setValue("allDetail", data);
      // category: 類別，0:全部，1：維護，2:通知
      const maintainData = data.filter((item) => item.category === "1");
      setValue("maintainDetail", maintainData);
      const noticeData = data.filter((item) => item.category === "2");
      setValue("noticeDetail", noticeData);
    }
  }, [systemNotification?.data]);

  const renderCell: TableProps<Idetail>["renderCell"] = (params) => {
    const { field, row } = params;
    const strArr = row[EnumDetail.content].split("<br>");
    switch (field) {
      case EnumDetail.content:
        return (
          <div>
            {strArr.map((str, index) => (
              <>
                <span key={index}>{str}</span>
                <br />
              </>
            ))}
          </div>
        );

      default:
        break;
    }
    return undefined;
  };

  return (
    <>
      <TitleIcon icon={<i className="icon-clipboard" />} title="訊息公告" />
      <Rim className="has-collapse">
        <TabContainer activeKey={activeKey}>
          <Tabs
            data={initTabs}
            activeKey={activeKey}
            onSelect={(newKey) => {
              setActiveKey(newKey as EnumTab);
            }}
          />
          <TabContent>
            {initTabs.map((v) => {
              return (
                <TabPane key={v.activeKey} eventKey={v.activeKey}>
                  {v.activeKey === EnumTab.all && (
                    <Table
                      size="sm"
                      data={allDetail}
                      columns={columns}
                      renderCell={renderCell}
                      disabledPagination
                    />
                  )}
                  {v.activeKey === EnumTab.notice && (
                    <Table
                      size="sm"
                      data={noticeDetail}
                      columns={columns}
                      renderCell={renderCell}
                      disabledPagination
                    />
                  )}
                  {v.activeKey === EnumTab.maintain && (
                    <Table
                      size="sm"
                      data={maintainDetail}
                      columns={columns}
                      renderCell={renderCell}
                      disabledPagination
                    />
                  )}
                </TabPane>
              );
            })}
          </TabContent>
        </TabContainer>
      </Rim>

      <div
        className="d-flex justify-content-center"
        style={{ marginTop: "30px" }}
      >
        <h5 style={{ color: "#6e7c96" }}>
          本公告內容自通知發布日起保留一年，屆滿後系統將自動刪除。
        </h5>
      </div>
    </>
  );
};

export default Announcement;
