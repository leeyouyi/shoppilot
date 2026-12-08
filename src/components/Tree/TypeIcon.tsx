type Props = {
  droppable?: boolean;
};

const TreeIcon: React.FC<Props> = (props) => {
  const { droppable } = props;

  if (droppable) {
    return <i className="icon-list" />;
  }
  return <i className="icon-clipboard" />;

  // switch (fileType) {
  //   case 'image':
  //     return <i className="icon-clipboard" />;
  //   case 'csv':
  //     return <i className="icon-clipboard" />;
  //   case 'text':
  //     return <i className="icon-clipboard" />;
  //   default:
  //     return <i className="icon-clipboard" />;
  //   // return null;
  // }
};

export default TreeIcon;
