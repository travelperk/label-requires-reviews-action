import { readFileSync } from 'fs'
import { join } from 'path'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const yaml = require('js-yaml')

const workspace = yaml.load(
    readFileSync(join(__dirname, '..', 'pnpm-workspace.yaml'), 'utf8')
)

describe('pnpm supply-chain config', () => {
    test('install quarantine is enabled', () => {
        expect(workspace.minimumReleaseAge).toBeGreaterThan(0)
    })

    test('quarantine exemptions pin exact versions, not name patterns', () => {
        const patterns = (workspace.minimumReleaseAgeExclude ?? []).filter(
            (entry: string) => entry.includes('*')
        )
        expect(patterns).toEqual([])
    })
})
