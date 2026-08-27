import {ShieldCheck} from 'lucide-react';export default function EmptyState({children='No records available yet.'}){return <div className="empty"><ShieldCheck size={28}/><p>{children}</p></div>}
