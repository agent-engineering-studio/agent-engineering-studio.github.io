---
title: "Whoever fixes the bug doesn't get to grade the fix"
description: "Lab Notes. claude-spec-template is an open source starting point for projects written with Claude Code. It splits the work between different agents: one finds the cause, one writes the test, one makes the fix, others review. At the end of each turn an automatic check runs the tests, looks for secrets and asks for a security review where it is needed. The goals, where the ideas come from, and the limits."
pubDate: 2026-12-28
author: "Giuseppe Zileni"
tags: ["lab-notes", "claude-spec-template", "claude-code", "spec-kit", "code-review", "ai-agents", "english"]
project:
  name: "claude-spec-template"
  repo: "https://github.com/gzileni/claude-spec-template"
  docs: "https://gzileni.github.io/claude-spec-template/"
draft: false
lang: "en"
---

Two items in the cart, one for 20 euros and one for 30. A 10 per cent discount. The right total is 45 euros. The program says **-450**.

The mistake is small: someone wrote `1 - discount` and forgot that the discount is a percentage. An AI agent fixes it in seconds. Then it writes a test, reads its own work again and says that all is well.

But who checked it? The same one who wrote it.

This Lab Note is about **claude-spec-template**, a starting point for projects written with [Claude Code](https://code.claude.com/docs), Anthropic's assistant for working on code. The goal fits in one sentence: whoever fixes the bug should not be the one who grades the fix.

<video controls muted playsinline preload="metadata" poster="/images/blog/claude-spec-template-poster-en.jpg">
  <source src="/videos/claude-spec-template-en.mp4" type="video/mp4">
</video>

*The template in 95 seconds, with no audio: the logic of the repository, the path of a bug, the check at the end of a turn, security, new features. The messages in the coloured boxes are the ones the check writes.*

## The problem in short

If an agent has misunderstood the cause of an error, it will write the wrong fix. Then it will write a test that confirms its wrong idea. The test passes, the review is good, and the error is still there.

It happens to people too. That is why, in a team, a colleague reads the code. With an agent the colleague is often missing: it does everything itself, in the same conversation, with the same beliefs.

The template tries to put the colleague back. It has three goals:

- **split the jobs**, so that the one who writes is not the one who judges;
- **make the check automatic**, so that it does not depend on the model's good will;
- **start from a specification** when building something new.

## The logic of the repository

The repository does not contain an application. It contains the rules, the roles and the checks that Claude Code finds when you open the folder. It works like this.

**A sentence goes in.** You write what you need, in normal words. The `CLAUDE.md` file, which Claude reads at the start, says which path to take:

- an **error** must be proven: first the cause, then a test that fails, then the fix;
- a **new feature** must be designed: first the specification, then the plan, then the code;
- a **small, clear change** is made straight away;
- a **question** gets an answer, with no other steps.

**Everyone in their place.** The paths are described in `.claude/skills/`, a folder of procedures. Those who follow them are described in `.claude/agents/`: for each agent it says what it does and what it cannot touch.

**One way out.** If the code has changed, whichever path it comes from, it goes through the same check: first the tests, then the review. What "it works" means is written in one place only, the `scripts/check` file. The agents, the automatic check and GitHub all use it.

**A memory.** When a mistake could happen again, a line goes into `.claude/review-context.md`. The agent that looks for causes and the ones that review the code read it every time. So the project learns from its own mistakes, even when the conversation is long over.

The rest of the article looks at the single pieces up close.

## Splitting the jobs

A **subagent** is an agent that is given one part of the work: it receives a task, works on its own and reports the result. It does not see the main conversation, so it does not inherit its beliefs. The template has seven.

When a bug is reported, the first one looks for the cause and proves it with evidence, but fixes nothing. The second writes a test that must fail: if it passes, the diagnosis was wrong and the work starts again. The third makes the smallest possible fix, and cannot edit the tests. The fourth runs the checks and reports the result.

Then comes the review. Several reviewers read the same code, on different models, without seeing each other. The last agent takes their findings and checks them one by one in the code. If a defect is real, the work goes back to the fix. The seventh agent only comes in when the change touches delicate parts, and we meet it further on.

All this starts from a normal sentence, such as "login fails after refreshing the page". At the end the project has one more test, which stays there and keeps watch.

## Why several reviewers

The idea comes from an article on the GitHub blog, [*More agents, fewer blind spots*](https://blog.github.com/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/), which explains how code review works in Copilot.

The reasoning is simple. Say that one reviewer finds a certain bug 60 times out of 100. Two independent reviewers find it 84 times out of 100, three reviewers 94. But the same model, repeated, tends to miss the same things every time. So it helps to mix different models: in GitHub's tests, for the same cost, the critical bugs found go from 61.3 to 66.2 per cent.

These numbers are about Copilot, not about this template. And there is an important difference: GitHub mixes models from different companies, here they are all Claude models. They probably have more blind spots in common.

The number of reviewers changes with the risk. There are two for a change of up to 60 lines. There are three if the change is longer, or if it touches delicate parts such as logins, payments or secrets. There are five for very large changes.

## A check that doesn't forget

Instructions given to a model are advice: it usually follows them, sometimes it does not. The most important part needed something more solid.

Claude Code supports **hooks**: small programs that start by themselves at a precise moment, whatever the model has decided. The template uses one at the end of every turn in which code has changed. We call it the **gate**.

The gate asks two questions. The first: do the tests pass? Here is its answer for the cart at the beginning:

```
scripts/check failed (exit 1). Find the root cause [...]
Do not weaken, skip or delete tests to get a pass.

AssertionError: -450 != 45
```

Claude receives this message and goes back to work. Once the calculation is fixed, the second question arrives: has anyone reviewed this code?

```
Checks pass. This code has not been reviewed yet: run the quality-gate skill.
```

Passing tests are not enough. And if the code changes after the review, the review must be done again, but only on the new part.

After five failed attempts the gate gives up and warns that the check has **not** passed. It is better to know than to stay stuck, or to believe that everything is fine.

## Security goes through the same check

*Update of 31 December 2026.*

At first, security was one line among the instructions: "do not write secrets in the code". A recommendation, in other words. Version 0.2 treats it like the tests: one part stays written in the rules, the part that matters is verified by the gate.

**Secrets.** A **secret** is a key, a token or a password: whoever reads it can get in as you. The gate looks for them in the added lines, at three moments: when Claude is about to write a file, at the end of the turn and on GitHub. If it finds one, it answers like this:

```
Possible secret in the change: src/conf.py:2 (AWS access key).
Remove it and read the value from the environment or the secret store. [...]
```

The message says where it is and what kind of secret it is. It never repeats the value.

**The delicate parts.** When a change touches logins, permissions, payments or infrastructure, one more reviewer joins the others: `security-reviewer`. It reads the code as an attacker would: where each piece of data comes from, who can control it, where it ends up. Without it, the gate does not record the review:

```
This change touches sensitive files: run the security-reviewer
on the same diff, then record with --security.
```

**Libraries.** The `scripts/check` file also checks whether the libraries the project uses have known security defects. It uses the tool of the language, for example `npm audit` or `pip-audit`. If the tool is not installed it says so, with the word `SKIPPED`: a check that was skipped does not count as passed.

**Specifications.** The constitution gets one more principle, "secure by default". A plan that handles personal data, credentials or money must list its **abuse cases**: what someone who wants to take advantage would try. Each case becomes a test.

I tried it on the template itself. The change that adds these checks was reviewed six times, each time by three or five reviewers plus the security one. They found real defects in the new checks themselves. The most instructive: on a computer set to Italian, the audit of .NET libraries said "all fine" even with a vulnerable library, because it looked for a sentence in English. It is the problem this article starts from, seen from another side: a check, too, needs to be checked by someone else.

## New features start from a specification

A bug has a right answer. A new feature does not: first someone has to decide what it should do.

That is why the template includes [**Spec Kit**](https://github.com/github/spec-kit), GitHub's open source project for *spec-driven development*: first you write what you want, then the code. You ask "add a CSV export" and the work moves in stages. First the specification, with the doubts cleared up. Then the plan, the list of tasks and the code. At the end, a check of what is missing.

The template adds one rule. In Spec Kit's templates tests are optional, here they are mandatory and are written before the code. It is one of the six principles in the project's **constitution**, the document that every plan must respect. The other five: find the cause before fixing, have someone else verify, choose the simplest solution, report the results honestly, be secure by default.

## Trying it

You need git, Python 3.9 or later, the [GitHub CLI](https://cli.github.com) and Claude Code.

```bash
gh repo create my-project --template gzileni/claude-spec-template --private --clone
cd my-project
claude "/project-setup Orders API, FastAPI"
```

The last command adapts the template to the project: replace "Orders API, FastAPI" with what you want to build. The first time, Claude Code asks whether you trust the folder. Before saying yes, it is worth reading `.claude/settings.json`: it is the file that says which programs start by themselves.

The template can also be added to an existing project. The steps are in the [README](https://github.com/gzileni/claude-spec-template#getting-started).

## The limits, stated plainly

**It has been tried, but not measured.** I have already used it on real projects. But there are no published numbers: I cannot say how many more bugs it finds, or how much time it saves. The automatic tests in the repository check the gate and the consistency of the files, not the behaviour of the agents.

**The gate knows that a review was recorded, not whether it was done well.** It checks that there were enough reviewers and that the code is exactly the same. The quality of the judgement is still up to the models.

**The model chooses the path, and it can be wrong.** If it does not recognise a bug as a bug, you can start the flow by hand, by typing `/bugfix`.

**The limits on the agents are not a safe.** The agent that makes the fix cannot edit the tests with the normal tools, but a shell command could. They are there to reduce mistakes, not to stop someone who wants to get around them.

**The secret scan knows the common formats, not all of them.** It recognises the keys of the most widespread services and passwords written in plain text, with simple rules. It can be wrong both ways: miss a secret in an unusual format, or take an ordinary name for a secret. It does not replace the scanning GitHub does on the server.

**It costs more.** Every code change uses two to five reviewers, so more tokens. On the delicate parts one more is added. For a quick experiment the gate can be turned off.

## Why it is worth it

Agents write code faster and faster. What does not grow at the same speed is the time of the people who have to check it.

claude-spec-template does not take the person out of the loop. It tries to hand them work that someone else has already questioned: with a proven cause, a test that used to fail, and an honest list of what was not verified.

For the cart, that means 45 euros. And a test that remembers it.

---

**Learn more:** the [project site](https://gzileni.github.io/claude-spec-template/), the [code](https://github.com/gzileni/claude-spec-template), [GitHub's article on review with several agents](https://blog.github.com/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/) and [Spec Kit](https://github.com/github/spec-kit).

**Take part:** if you try it on a project of your own, tell us how it goes and where it gets things wrong. Just [open an issue](https://github.com/gzileni/claude-spec-template/issues): right now it is the most useful contribution.

*claude-spec-template is open source under the MIT licence. Spec Kit is by GitHub, MIT licence. An independent project, not affiliated with Anthropic or GitHub.*
