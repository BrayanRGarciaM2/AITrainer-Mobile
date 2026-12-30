import assert from 'node:assert/strict'
import { parseAllDocuments } from 'yaml'
import { flow } from './driver.ts'
import { routes } from './routes.ts'

for(const route of Object.values(routes)) {
  const docs = parseAllDocuments(flow('com.aitrainer.e2e',route))
  assert.equal(docs.length,2)
  assert(docs.every(doc=>!doc.errors.length))
  const commands = docs[1].toJS()
  assert.equal(commands[0].launchApp.arguments.fixture,route.fixture)
  assert.equal(commands.filter((c:object)=>'tapOn' in c).length,route.actions.length)
  assert.equal(commands.filter((c:object)=>'assertVisible' in c).length,1+route.expect.length)
}
console.log('30 flujos YAML verificados sin iniciar el dispositivo')
