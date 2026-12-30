import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stringify } from 'yaml'
import type { Route } from './routes.ts'

const text = (s: string) => '(?is).*\\Q'+s+'\\E.*'
export function flow(appId:string, route:Route) {
  const clean = {assertNotVisible:{text:'(?is).*\\b(?:HU|CU|RF|RNF|E2E)[ -]*[0-9]+\\b.*'}}
  const show = (s:string) => ({scrollUntilVisible:{element:{text:text(s)},direction:'DOWN',timeout:8000,visibilityPercentage:60}})
  const commands = [
    {launchApp:{arguments:{fixture:route.fixture},stopApp:true}},
    {assertVisible:{text:text(route.start)}},clean,
    ...route.actions.flatMap(s=>[show(s),{tapOn:{text:text(s)}},clean]),
    ...route.expect.map(s=>({assertVisible:{text:text(s)}})),clean
  ]
  return stringify({appId})+'---\n'+stringify(commands,{aliasDuplicateObjects:false})
}

export async function exercise(code:string,route:Route) {
  const id = process.env.E2E_APP_ID
  assert(id && id.endsWith('.e2e'), 'Falta E2E_APP_ID con sufijo .e2e. Se requiere la compilación aislada de React Native.')
  const dir = mkdtempSync(join(tmpdir(),'aitrainer-'))
  try {
    const file = join(dir, code+'.yaml')
    writeFileSync(file,flow(id,route))
    const args = process.env.MAESTRO_DEVICE ? ['--device',process.env.MAESTRO_DEVICE] : []
    const res = spawnSync('maestro',[...args,'test',file],{stdio:'inherit',timeout:150000})
    if (res.error) throw res.error
    assert.equal(res.status,0,code+' falló en Maestro')
  } finally { rmSync(dir,{recursive:true,force:true}) }
}
