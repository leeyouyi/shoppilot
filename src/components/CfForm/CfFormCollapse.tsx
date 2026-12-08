import { useState } from "react";
import { Collapse } from "react-bootstrap";
import { classCombine } from "ui-kit/consts";
import EditForm from "./component/EditForm";
import EditFormRows, { IcfFormRow } from "./component/EditFormRows";

export interface CfFormCollapseProps {
  className?: string;
  rows: IcfFormRow[];
  collapseRows: IcfFormRow[];
}

const CfFormCollapse = (props: CfFormCollapseProps) => {
  const { className, rows, collapseRows } = props;

  const [open, setOpen] = useState(false);

  return (
    <>
      <EditForm className={className}>
        <EditFormRows rows={rows} />
        <Collapse in={open}>
          <div>
            <EditFormRows rows={collapseRows} />
          </div>
        </Collapse>
      </EditForm>

      <button
        type="button"
        className={classCombine(
          "btn",
          "btn-sm",
          "btn-collapse-toggle",
          !open && "collapsed"
        )}
        onClick={() => setOpen((prev) => !prev)}
      >
        <i />
        <span>進階搜尋</span>
      </button>
    </>
  );
};

export default CfFormCollapse;
