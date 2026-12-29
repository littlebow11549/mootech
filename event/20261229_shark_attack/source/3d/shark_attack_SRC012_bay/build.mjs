// Keep the original build command. The Blender source now produces a volume model.
import {copyFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
const dir=process.argv[2]||mkdtempSync(join(tmpdir(),'sunshine-'))
const builder=fileURLToPath(new URL('build.py',import.meta.url))
execFileSync('blender',['-b','--python-exit-code','1','-P',builder,'--',dir],{stdio:'inherit'})
copyFileSync(join(dir,'Sunshine.glb'),new URL('../../../assets/3d/models/shark_attack_3D003_sunshine-bay.glb',import.meta.url))
console.log('Editable source and GLB',dir)
