import { APP_PATH } from "config";
import Layout from "App/Layout";
import Login from "App/Login";
import { EnumRouter } from "App/consts";

interface IrouterData {
  url: string;
  component: JSX.Element;
}

export const indexRouter: IrouterData[] = [
  { url: EnumRouter.登入, component: <Login /> },
  { url: `${APP_PATH}*`, component: <Layout /> },
];
export default indexRouter;
