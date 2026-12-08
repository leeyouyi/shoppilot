import { Iobject } from 'ui-kit/type';

/** file array to serial Obj */
const filesToSerialObj = (
  name: string,
  files: File[],
  single = false,
): Iobject => {
  const returnObj: Iobject = {};
  files.forEach((obj, idx) => {
    returnObj[`${name}${single ? '' : idx + 1}`] = obj;
  });
  return returnObj;
};

export default filesToSerialObj;
