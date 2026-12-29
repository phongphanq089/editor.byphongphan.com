export type ApiTableRow = {
  name: string
  type: string
  defaultValue?: string
  description: string
  status?: "active" | "reserved"
}

type ApiTableProps = {
  rows: ReadonlyArray<ApiTableRow>
}

export function ApiTable({ rows }: ApiTableProps) {
  return (
    <div className="my-5 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
              Prop
            </th>
            <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
              Type
            </th>
            <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
              Default
            </th>
            <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/70">
          {rows.map((row) => (
            <tr key={row.name} className="align-top">
              <td className="px-3.5 py-3 font-mono text-[13px] font-medium whitespace-nowrap text-foreground">
                {row.name}
              </td>
              <td className="px-3.5 py-3 font-mono text-[13px] whitespace-nowrap text-foreground/75">
                {row.type}
              </td>
              <td className="px-3.5 py-3 font-mono text-[13px] whitespace-nowrap text-foreground/75">
                {row.defaultValue ?? "—"}
              </td>
              <td className="min-w-56 px-3.5 py-3 text-sm leading-6 text-foreground/85">
                {row.description}
                {row.status === "reserved" && (
                  <span className="ml-1.5 font-mono text-xs text-foreground/60">
                    (planned)
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
