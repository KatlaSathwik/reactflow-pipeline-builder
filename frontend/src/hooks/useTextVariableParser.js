import { useMemo } from 'react';
import { hasMalformedTemplate, parseVariables } from '../utils/textVariableUtils';

export const useTextVariableParser = (text) => {
  const variables = useMemo(() => parseVariables(text), [text]);
  const malformed = useMemo(() => hasMalformedTemplate(text), [text]);
  return { variables, malformed };
};

