import { mkdir, copyFile } from 'node:fs/promises'
import { projects } from '../src/projects.js'

// Allow direct case-study links to work on static hosts with directory indexes.
for (const route of ['about','projects','contact',...projects.map(p=>'projects/'+p.slug)]) {
  await mkdir('dist/'+route, {recursive:true})
  await copyFile('dist/index.html', 'dist/'+route+'/index.html')
}
