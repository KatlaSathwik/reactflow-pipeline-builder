import { InputNode } from '../../nodes/inputNode';
import { LLMNode } from '../../nodes/llmNode';
import { OutputNode } from '../../nodes/outputNode';
import { TextNode } from '../../nodes/textNode';
import { APINode } from '../../nodes/apiNode';
import { MathNode } from '../../nodes/mathNode';
import { FilterNode } from '../../nodes/filterNode';
import { DelayNode } from '../../nodes/delayNode';
import { JSONNode } from '../../nodes/jsonNode';

export const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: APINode,
  math: MathNode,
  filter: FilterNode,
  delay: DelayNode,
  json: JSONNode,
};

