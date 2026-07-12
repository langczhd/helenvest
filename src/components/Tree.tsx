import type { TreeNode } from "@/types";

function TreeItem({ node, depth }: { node: TreeNode; depth: number }) {
  return (
    <div style={{ marginLeft: depth * 24 }} className="relative">
      {depth > 0 && (
        <span className="absolute left-[-16px] top-0 h-full w-[1px] bg-gold-700/30" />
      )}
      {depth > 0 && (
        <span className="absolute left-[-16px] top-3 h-[1px] w-[16px] bg-gold-700/30" />
      )}
      <div className="flex items-center gap-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
        <span className="font-display text-sm text-gold-200">{node.name}</span>
        {node.title && (
          <span className="font-serif text-xs text-parchment-100/50">— {node.title}</span>
        )}
      </div>
      {node.children?.map((child, i) => (
        <TreeItem key={i} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}

export default function Tree({ root }: { root: TreeNode }) {
  return (
    <div className="py-2">
      <TreeItem node={root} depth={0} />
    </div>
  );
}
