// How Friday went, and why.
export function judge(scenario, { asked, choice, picks }) {
  const { friday, facts, critical, build } = scenario
  const found = asked.map((q) => q.fact)
  const checks = [
    [critical.every((k) => found.includes(k)), 'You found the two facts that change the design', critical.map((k) => facts[k]).join(' ')],
    [choice === build.good, 'Your demo did not overstate', build.bad.note],
    [picks.opening === friday.openings.good, 'You opened with their result', 'It shows them early that this is about their problem.'],
    [picks.hard === friday.hard.good, 'You answered the hard question honestly', 'A promise you cannot keep can end the project later.'],
    [picks.close === friday.close.good, 'You closed with a safe next step and a date', 'Without a date there is nothing to follow up, and a risky first step is easy to refuse.'],
  ]
  const good = checks.filter(([ok]) => ok).length
  let ending = ['Not this time.', scenario.endings.lose]
  if (good === checks.length) ending = ['The pilot is on.', scenario.endings.win]
  else if (choice === build.good && good >= 3) ending = ['Come back with answers.', scenario.endings.mid]
  return { checks, good, ending }
}
