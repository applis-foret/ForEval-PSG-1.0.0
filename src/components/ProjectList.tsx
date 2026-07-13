import { Download, FilePlus2, FolderOpen, Trash2, Upload } from 'lucide-react';
import type { Project } from '../types';
export function ProjectList({projects,onOpen,onCreate,onDelete,onImport}:{projects:Project[];onOpen:(p:Project)=>void;onCreate:()=>void;onDelete:(id:string)=>void;onImport:(f:File)=>void}) {
  return <div className="shell landing">
    <div className="hero"><div><p className="eyebrow">FOREVAL</p><h1>Plans simples de gestion</h1><p>Préparer, contrôler et exporter un PSG forestier, même hors connexion.</p></div><button className="primary" onClick={onCreate}><FilePlus2 size={18}/>Nouveau dossier</button></div>
    <div className="toolbar"><label className="button"><Upload size={17}/>Importer un dossier<input hidden type="file" accept=".json,.foreval-psg.json" onChange={e=>e.target.files?.[0]&&onImport(e.target.files[0])}/></label><span>{projects.length} dossier(s)</span></div>
    <div className="cards">{projects.map(p=><article className="project-card" key={p.id}><div><span className="badge">{p.region}</span><h3>{p.name}</h3><p>{p.owner || 'Propriétaire non renseigné'}</p><p>{p.municipality || 'Commune non renseignée'} · {p.startYear}–{p.startYear+p.durationYears}</p></div><div className="card-actions"><button onClick={()=>onOpen(p)}><FolderOpen size={17}/>Ouvrir</button><button className="danger-ghost" onClick={()=>confirm('Supprimer ce dossier ?')&&onDelete(p.id)}><Trash2 size={17}/></button></div></article>)}</div>
    {!projects.length && <div className="empty"><Download size={40}/><h2>Aucun dossier</h2><p>Créez un PSG ou importez une sauvegarde ForEval.</p></div>}
  </div>
}
