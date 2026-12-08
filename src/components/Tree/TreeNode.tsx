import { ReactNode, Ref } from 'react';
import Button from 'ui-kit/Button';
import ButtonVariantEnum from 'ui-kit/Button/enum';
import { classCombine } from 'ui-kit/consts';
import DivSX, { DivSXProps } from 'ui-kit/@emotion/DivSX';
import styled from '@emotion/styled';
import { NodeModel } from './type';

const StyledDivSx = styled(DivSX)(({ indent }: { indent: number }) => ({
  display: 'flex',
  alignItems: 'center',
  height: '32px',
  marginInlineStart: indent,
}));

export interface TreeNodeProps<T> extends Omit<DivSXProps, 'onClick'> {
  /** button ref */
  btnRef: Ref<HTMLButtonElement>;
  node: NodeModel<T>;
  depth: number;
  isOpen: boolean;
  onToggle: (id: NodeModel<T>['id']) => void;
  onClick?: (node: NodeModel<T>) => (e: React.MouseEvent) => void;
  /** 開頭裝飾，可放入字串、HTML Tag、Icon */
  startAdornment?: (props: TreeNodeProps<T>) => ReactNode;
}

const iconSize = 24;
const droppableMarginEnd = 4;

const TreeNode = <T,>(props: TreeNodeProps<T>) => {
  const {
    btnRef,
    node,
    depth,
    onToggle,
    isOpen,
    onClick,
    className,
    startAdornment,
    ...other
  } = props;
  const { droppable, id, text } = node;
  const indent =
    depth * (iconSize + droppableMarginEnd) +
    (droppable ? 0 : iconSize + droppableMarginEnd);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggle(id);
  };

  return (
    <StyledDivSx
      className={classCombine(`tree-node`, className)}
      indent={indent}
      {...other}
    >
      {droppable && (
        <DivSX
          sx={{
            height: iconSize,
            width: iconSize,
            marginInlineEnd: droppableMarginEnd,
            transition: 'transform linear 0.1s',
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
          }}
        >
          <Button
            variant={ButtonVariantEnum.light}
            onClick={handleToggle}
            style={{ padding: '2px 5px 0', border: 0, fontSize: 12 }}
          >
            <i className="icon-chevron-right" />
          </Button>
        </DivSX>
      )}
      {startAdornment && (
        <DivSX sx={{ width: iconSize }}>{startAdornment(props)}</DivSX>
      )}
      <DivSX>
        <Button
          ref={btnRef}
          variant={ButtonVariantEnum.none}
          onClick={(e) => {
            e.stopPropagation();
            if (onClick) onClick(node)(e);
            else handleToggle(e);

            // alert(JSON.stringify(data));
          }}
          style={{ padding: '0.375rem 0.5rem' }}
        >
          {text}
        </Button>
      </DivSX>
    </StyledDivSx>
  );
};

export default TreeNode;
