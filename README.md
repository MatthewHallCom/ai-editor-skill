# AI Editor

A Claude Code plugin that acts as an expert editorial reviewer for prose documents. It reads your writing, infers your style, and inserts editorial suggestions directly into the file using [CriticMarkup](https://criticmarkup.com/) syntax. It also detects and flags signs of AI-generated writing so you can humanize your text.

The AI-writing detection logic is based on the [Humanizer](https://github.com/blader/humanizer) skill by [@blader](https://github.com/blader), which catalogs patterns of AI-generated writing (inflated symbolism, promotional language, overused AI vocabulary, filler phrases, and more). AI Editor integrates these detection patterns into a full editorial workflow with multiple edit depths.

## How It Works

1. **Read & Analyze** — You provide a file path (or the skill detects your active file from the IDE). It reads the document and infers tone, voice, audience, and style patterns. It also scans for AI-writing tells.
2. **Confirm Style** — It presents its style analysis and asks you to confirm or adjust before editing.
3. **Select Edit Depth** — You choose from four levels:
   - **Light copyedit**: Grammar, spelling, punctuation. Only clear errors.
   - **Substantive edit**: Sentence restructuring, flow, stronger phrasing.
   - **Developmental feedback**: High-level structural notes on argument, pacing, and tone.
   - **Humanizer pass**: Focused scan for every AI-writing pattern in the reference list.
4. **Edit bottom-to-top** — Edits are applied from the end of the file upward to avoid line-number drift, using CriticMarkup syntax (`{++add++}`, `{--delete--}`, `{~~old~>new~~}`, `{==highlight==}{>>reason<<}`, `{>>comment<<}`).
5. **Summary** — Reports edit counts, top themes, AI patterns detected, and sections needing attention.

Protected zones (frontmatter, code blocks, tables, links, etc.) are never touched.

## Install

### Via Claude Code Plugin (recommended)

```
/plugin marketplace add MatthewHallCom/ai-editor-skill
/plugin install ai-editor@ai-editor
```

This installs the skill globally — available in all projects.

### Manual Install

```bash
# Per-project
git clone https://github.com/MatthewHallCom/ai-editor-skill.git
cp -r ai-editor-skill/.claude/skills/ai-editor your-project/.claude/skills/

# Global (all projects)
git clone https://github.com/MatthewHallCom/ai-editor-skill.git
mkdir -p ~/.claude/skills
cp -r ai-editor-skill/.claude/skills/ai-editor ~/.claude/skills/
```

No dependencies, no build step.

## Usage

```
/ai-editor path/to/your-document.md
```

```
/ai-editor content/blog/my-post.md
```

If you're using the VS Code or JetBrains extension, you can also just run `/ai-editor` with no argument — the skill will detect the file you have open and ask you to confirm before editing.

Claude will read the file, confirm your style, ask what level of editing you want, then insert CriticMarkup suggestions inline. Open the file in an editor that supports CriticMarkup (like [Obsidian](https://obsidian.md/) with the CriticMarkup plugin) to review and accept/reject each suggestion.

## CriticMarkup Syntax

| Type | Syntax | Example |
|------|--------|---------|
| Addition | `{++text++}` | `{++missing word++}` |
| Deletion | `{--text--}` | `{--redundant word--}` |
| Substitution | `{~~old~>new~~}` | `{~~pretty good~>strong~~}` |
| Highlight | `{==text==}{>>reason<<}` | `{==vague claim==}{>>needs citation<<}` |
| Comment | `{>>note<<}` | `{>>consider splitting this section<<}` |

## AI Writing Patterns Detected

The humanizer pass scans for patterns including:

- Inflated symbolism ("a beacon of hope")
- Promotional language ("groundbreaking", "nestled", "vibrant")
- Superficial -ing analyses ("symbolizing...", "showcasing...")
- Overused AI vocabulary ("delve", "tapestry", "landscape", "pivotal")
- Copula avoidance ("serves as" instead of "is")
- Negative parallelisms ("Not only...but also...")
- Em dash overuse, rule of three forcing, excessive hedging
- Chatbot residue ("I hope this helps", "Certainly!")
- Soulless writing detection (uniform structure, no personality)

See the full reference list in the [SKILL.md](.claude/skills/ai-editor/SKILL.md).

## Designed for Obsidian

AI Editor is designed to work with [Obsidian](https://obsidian.md/) using two companion plugins:

- **[Obsidian Claude Sidebar IDE](https://github.com/MatthewHallCom/obsidian-claude-sidebar-ide)** — run Claude Code directly from the Obsidian sidebar, so you can invoke `/ai-editor` without leaving your editor
- **[Obsidian CriticMarkup](https://github.com/Fevol/obsidian-criticmarkup)** — renders CriticMarkup suggestions inline with accept/reject controls, so you can review edits visually

Together, these give you a full editorial workflow: write in Obsidian, run the skill from the sidebar, and review suggestions inline — all without switching apps.

That said, AI Editor works anywhere you have `.md` files. The skill only needs Claude Code and a file path. You can run it from the terminal, review the CriticMarkup in any text editor, and manually accept or reject changes.

## Requirements

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) CLI installed and working
- Optional: [Obsidian](https://obsidian.md/) + [Claude Sidebar](https://github.com/derek-larson14/obsidian-claude-sidebar) + [CriticMarkup plugin](https://github.com/Fevol/obsidian-criticmarkup) for the best experience

## License

MIT
