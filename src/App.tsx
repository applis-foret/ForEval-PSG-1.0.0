import { useEffect, useState } from 'react';
import type { Project } from './types';
import { loadProjects, saveProjects, importProject } from './lib/storage';
import { newProject } from './lib/factory';
import { ProjectList } from './components/ProjectList';
import { ProjectApp } from './components/ProjectApp';
export default function App(){const [projects,setProjects]=useState<Project[]>(loadProjects);const [active,setActive]=useState<string|null>(null);useEffect(()=>saveProjects(projects),[projects]);const current=projects.find(p=>p.id===active);const update=(p:Project)=>setProjects(ps=>ps.map(x=>x.id===p.id?p:x));return current?<ProjectApp project={current} onChange={update} onBack={()=>setActive(null)}/>:<ProjectList projects={projects} onOpen={p=>setActive(p.id)} onCreate={()=>{const p=newProject();setProjects(x=>[p,...x]);setActive(p.id)}} onDelete={id=>setProjects(x=>x.filter(p=>p.id!==id))} onImport={async f=>{try{const p=await importProject(f);setProjects(x=>[p,...x]);setActive(p.id)}catch(e){alert((e as Error).message)}}}/>}
