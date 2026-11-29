import { profile, skills, projects, interests } from '../data'

// A line is a list of [className, text] tokens. Everything is built from your real data.
const str = (x) => ['ts', `"${x}"`]
const list = (items) => items.flatMap((x, i) => (i ? [['tp', ', '], str(x)] : [str(x)]))
const used = skills.used.map((s) => s.name)

const LINES = [
  [['tc', '// developer.js']],
  [],
  [['tk', 'const'], ['', ' '], ['tv', 'varney'], ['tp', ' = {']],
  [['', '  '], ['tr', 'name'], ['tp', ': '], str(profile.name), ['tp', ',']],
  [['', '  '], ['tr', 'role'], ['tp', ': '], str(profile.title), ['tp', ',']],
  [['', '  '], ['tr', 'education'], ['tp', ': '], str('EST Salé, UM5 Rabat'), ['tp', ',']],
  [['', '  '], ['tr', 'stack'], ['tp', ': [']],
  [['', '    '], ...list(used.slice(0, 3)), ['tp', ',']],
  [['', '    '], ...list(used.slice(3)), ['tp', ',']],
  [['', '  '], ['tp', '],']],
  [['', '  '], ['tr', 'learning'], ['tp', ': ['], ...list(['React', 'Databases', 'AI']), ['tp', '],']],
  [['tp', '};']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'function'], ['', ' '], ['tf', 'introduce'], ['tp', '({ '], ['tr', 'name'], ['tp', ', '], ['tr', 'role'], ['tp', ' }) {']],
  [['', '  '], ['tk', 'return'], ['', ' '], ['ts', '`'], ['tp', '${'], ['tr', 'name'], ['tp', '}'], ['ts', ' · '], ['tp', '${'], ['tr', 'role'], ['tp', '}'], ['ts', '`'], ['tp', ';']],
  [['tp', '}']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'const'], ['', ' '], ['tv', 'projects'], ['tp', ' = [']],
  ...projects.map((p) => [['', '  '], str(p.name), ['tp', ',']]),
  [['tp', '];']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'const'], ['', ' '], ['tv', 'interests'], ['tp', ' = [']],
  ...interests.map((x) => [['', '  '], str(x), ['tp', ',']]),
  [['tp', '];']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'const'], ['', ' '], ['tv', 'links'], ['tp', ' = {']],
  [['', '  '], ['tr', 'github'], ['tp', ': '], str(profile.github), ['tp', ',']],
  [['', '  '], ['tr', 'linkedin'], ['tp', ': '], str(profile.linkedin), ['tp', ',']],
  [['tp', '};']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'default'], ['', ' '], ['tv', 'varney'], ['tp', ';']],
]

export default function CodeBackdrop() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-win">
        <div className="bg-bar">
          <span className="lights"><i className="r" /><i className="y" /><i className="g" /></span>
          <span>developer.js — portfolio</span>
        </div>
        <div className="bg-tabs">
          <span className="bg-tab on">developer.js</span>
          <span className="bg-tab">skills.json</span>
          <span className="bg-tab">README.md</span>
        </div>
        <div className="bg-code">
          {LINES.map((ln, n) => (
            <div key={n} className="bg-ln">
              <span className="bg-no">{n + 1}</span>
              <span className="bg-src">
                {ln.map(([c, x], j) => <span key={j} className={c}>{x}</span>)}
                {ln.length === 0 && '\u200b'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}