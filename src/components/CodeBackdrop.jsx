
import { profile, skills, projects, interests } from '../data'
import { experience } from '../experience'
import { education } from '../education'

// A line is a list of [className, text] tokens.
const str = (x) => ['ts', JSON.stringify(String(x ?? ''))]

const list = (items) =>
  items.flatMap((x, i) => (i ? [['tp', ', '], str(x)] : [str(x)]))

const used = skills.used.map((s) => s.name)

const projectNames = projects.map((p) => p.name)

// Keep the internship list in the same order as the experience data.
const internships = experience.map((item) => item.company)

// Use the actual education records.
const degrees = education.map((item) => item.title?.en ?? item.title)

// Display real profile data and portfolio content.
const LINES = [
  [['tc', '// developer.js']],
  [],
  [['tk', 'const'], ['', ' '], ['tv', 'developer'], ['tp', ' = {']],
  [['', '  '], ['tr', 'name'], ['tp', ': '], str(profile.name), ['tp', ',']],
  [['', '  '], ['tr', 'title'], ['tp', ': '], str(profile.title), ['tp', ',']],
  [['', '  '], ['tr', 'location'], ['tp', ': '], str('Morocco'), ['tp', ',']],
  [],
  [['', '  '], ['tr', 'education'], ['tp', ': [']],
  ...degrees.map((degree) => [['', '    '], str(degree), ['tp', ',']]),
  [['', '  '], ['tp', '],']],
  [],
  [['', '  '], ['tr', 'internships'], ['tp', ': [']],
  ...internships.map((company) => [['', '    '], str(company), ['tp', ',']]),
  [['', '  '], ['tp', '],']],
  [],
  [['', '  '], ['tr', 'stack'], ['tp', ': [']],
  [['', '    '], ...list(used.slice(0, 3)), ['tp', ',']],
  ...(used.length > 3
    ? [[['', '    '], ...list(used.slice(3)), ['tp', ',']]]
    : []),
  [['', '  '], ['tp', '],']],
  [],
  [['', '  '], ['tr', 'interests'], ['tp', ': [']],
  ...interests.map((item) => [['', '    '], str(item), ['tp', ',']]),
  [['', '  '], ['tp', '],']],
  [['tp', '};']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'function'], ['', ' '], ['tf', 'introduce'], ['tp', '({ '], ['tr', 'name'], ['tp', ', '], ['tr', 'title'], ['tp', ' }) {']],
  [['', '  '], ['tk', 'return'], ['', ' '], ['ts', '`'], ['tp', '${'], ['tr', 'name'], ['tp', '}'], ['ts', ' · '], ['tp', '${'], ['tr', 'title'], ['tp', '}'], ['ts', '`'], ['tp', ';']],
  [['tp', '}']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'const'], ['', ' '], ['tv', 'projects'], ['tp', ' = [']],
  ...projectNames.map((name) => [['', '  '], str(name), ['tp', ',']]),
  [['tp', '];']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'const'], ['', ' '], ['tv', 'links'], ['tp', ' = {']],
  [['', '  '], ['tr', 'github'], ['tp', ': '], str(profile.github), ['tp', ',']],
  [['', '  '], ['tr', 'linkedin'], ['tp', ': '], str(profile.linkedin), ['tp', ',']],
  [['tp', '};']],
  [],
  [['tk', 'export'], ['', ' '], ['tk', 'default'], ['', ' '], ['tv', 'developer'], ['tp', ';']],
]

export default function CodeBackdrop() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-win">
        <div className="bg-bar">
          <span className="lights">
            <i className="r" />
            <i className="y" />
            <i className="g" />
          </span>
          <span>developer.js — portfolio</span>
        </div>

        <div className="bg-tabs">
          <span className="bg-tab on">developer.js</span>
          <span className="bg-tab">experience.js</span>
          <span className="bg-tab">projects.js</span>
        </div>

        <div className="bg-code">
          {LINES.map((line, index) => (
            <div key={index} className="bg-ln">
              <span className="bg-no">{index + 1}</span>
              <span className="bg-src">
                {line.map(([className, value], tokenIndex) => (
                  <span key={tokenIndex} className={className}>
                    {value}
                  </span>
                ))}
                {line.length === 0 && '\u200b'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
