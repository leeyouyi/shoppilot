interface Base64ImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  data: string;
}
const Base64Img = (props: Base64ImgProps) => {
  const { data, ...other } = props;
  return data ? (
    <img src={`data:image/jpeg;base64,${data}`} alt={other.alt} {...other} />
  ) : (
    <> </>
  );
};
export default Base64Img;
