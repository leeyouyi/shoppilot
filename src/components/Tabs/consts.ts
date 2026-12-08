import { fieldErrorCount } from 'consts';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

const todoOrDown = (
  isSubmitted: boolean,
  errors?: Merge<FieldError, FieldErrorsImpl>,
) => {
  if (!isSubmitted) return {};

  const todoCount = fieldErrorCount(errors);
  if (todoCount > 0) return { todoCount };
  return { isDone: true };
};

export default todoOrDown;
