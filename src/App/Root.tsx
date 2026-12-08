import { useAppSelector } from "store/hooks";
import { Routes, Route, Navigate } from "react-router-dom";
import { selectNotify } from "features/notify/notifySlice";
import indexRouter from "router/indexRouter";
import NotifyToast from "components/NotifyToast";
import TopControl from "components/TopControl";
import { Suspense } from "react";
import LoadingMask from "components/LoadingMask";
import { EnumRouter } from "./consts";

const Root = (): JSX.Element => {
  const notify = useAppSelector(selectNotify);

  return (
    <Suspense fallback={<LoadingMask />}>
      <Routes>
        {indexRouter.map((v) => (
          <Route key={v.url} path={v.url} element={v.component} />
        ))}
        <Route path="*" element={<Navigate to={EnumRouter.登入} />} />
      </Routes>
      <NotifyToast {...notify} />
      <TopControl />
    </Suspense>
  );
};

export default Root;
