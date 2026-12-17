import type { ReactNode } from "react";

const email=process.env.NEXT_PUBLIC_SINA_EMAIL;
const phone=process.env.NEXT_PUBLIC_SINA_PHONE;
const symbols={
  mail:"M3 5h18v14H3z M3 6l9 7 9-7",
  phone:"M6 3H3c0 10 8 18 18 18v-5l-5-2-2 2a15 15 0 0 1-6-6l2-2-2-5Z",
  code:"m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  course:"m2 9 10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6m4-2v7",
  swap:"M3 8h17l-4-4M21 16H4l4 4",
};
export function Action({href,icon,children}:{href:string;icon:keyof typeof symbols;children:ReactNode}){
  const external=href.startsWith("https://");
  return <a className="action" href={href} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}>
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={symbols[icon]}/></svg>
    <bdi>{children}</bdi>
    <svg className="out" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
  </a>;
}
export function Contacts(){
  return <div className="links contacts">
    {email && <Action icon="mail" href={"mailto:"+email}>{email}</Action>}
    {phone && <Action icon="phone" href={"tel:"+phone.replace(/^0/,"+98")}>{phone}</Action>}
    <Action icon="code" href="https://github.com/mmovasseghi">GitHub</Action>
  </div>;
}
