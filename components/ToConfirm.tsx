/** Marks text that is still missing. None of these should be left when the site goes live. */
export function ToConfirm({ children }: { children: React.ReactNode }) {
  return <mark className="bg-yellow-200 px-1 text-zinc-900">[To confirm: {children}]</mark>;
}
