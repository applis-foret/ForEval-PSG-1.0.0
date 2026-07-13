import type { ReactNode } from 'react';
export function Field({label, children, hint}:{label:string; children:ReactNode; hint?:string}) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}
export function Section({title, children, actions}:{title:string; children:ReactNode; actions?:ReactNode}) {
  return <section className="panel"><header><h2>{title}</h2>{actions}</header>{children}</section>;
}
