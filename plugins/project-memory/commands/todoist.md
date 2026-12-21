---
description: Turn Todoist sync on or off for this project (one short task per active roadmap item, plus one general task), or show whether it is on.
argument-hint: "[on <Todoist project>|off]"
allowed-tools: Read, Edit, Bash(node:*)
---

If the project-memory skill isn't already in context, load it first. Its
"Todoist sync" section has the task formats and sync rules; this command
adds only how to turn sync on and off.

The arguments are: `$ARGUMENTS`

The script below reads and changes the setting. Run it with the Bash tool. If
`${CLAUDE_PROJECT_DIR}` is empty or appears unexpanded, use the current
working directory instead.

```
node "${CLAUDE_PLUGIN_ROOT}/scripts/config.js" "${CLAUDE_PROJECT_DIR}" todoist
```

If it prints `This project isn't tracked by project-memory.`, say so in one
line, mention `/project-memory:setup-tracking`, and stop.

## No arguments

Run the script as it is, and report its one-line result.

## `off`

Run the script with `off` added, and report its result. Add that it applies
right away, in open sessions too, and that existing Todoist tasks and the
`Todoist:` lines in the roadmap stay as they are.

## `on <Todoist project>`

1. Check that the Todoist tools are available in this session. If they
   aren't, change nothing, and say how to connect Todoist (once per
   computer):
   - turn on the Todoist connector in Claude, or
   - check `/mcp` for an existing Todoist server, and if there is none, run
     `claude mcp add --transport http todoist https://ai.todoist.net/mcp`.

   Then sign in through `/mcp`, start a new session, and run this command
   again. Stop here.
2. Look up the project in Todoist. If no name was given, list the user's
   Todoist projects, ask which one to use, and wait. If no project has that
   name, say so, list the ones that exist, and stop. Never create a project.
3. Run the script with `on "<project name>"` added, using the name exactly as
   Todoist has it, always in quotes.
4. Draft the first sync with the skill's rules. Show one numbered line per
   task under `**todoist**`, with its title, next step and link, ending with `Reply ok, or edit/skip by number.`, and
   wait for the reply. If there is nothing to add, say so instead.
5. Make the approved changes, and confirm in one line.

## Anything else

Say the argument must be `on <Todoist project>`, `off` or nothing.
