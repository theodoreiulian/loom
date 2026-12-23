import { Handle, Position } from '@xyflow/react';
import { HANDLE_TEXT, HANDLE_ROLE } from './handleStyles';
import type { HandleLayoutEntry } from './handleLayout';

/**
 * Input handles for a generator node: one for the prompt plus one per image
 * role the model actually supports, so start frames, end frames and references
 * never share a dot.
 */
export function InputHandles({ entries }: { entries: HandleLayoutEntry[] }) {
  return (
    <>
      {entries.map((entry) => (
        <Handle
          key={entry.id}
          type="target"
          position={Position.Left}
          id={entry.id}
          className={entry.kind === 'text' ? HANDLE_TEXT : HANDLE_ROLE[entry.kind]}
          style={{ top: entry.top }}
          title={entry.help ? `${entry.label} — ${entry.help}` : entry.label}
        />
      ))}
    </>
  );
}
