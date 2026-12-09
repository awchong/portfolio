'use client';

import Image from 'next/image';
import { AgenticWorkflowDiagram } from '@/components/AgenticWorkflowDiagram';
import styles from './page.module.css';

export function SolutionsSection() {
  return (
    <section className={styles.solutions}>
      <div className="container">
        <h2 className={styles.sectionLabel}>My Approach</h2>

        <div className={styles.solutionsContent}>

          {/* ── Sol 01 — Feature variant: Building the pipeline ─────────────────
              Text left / AgenticWorkflowDiagram right.
              Established in previous session — structure frozen. */}
          <div className={styles.solutionsRow}>

            {/* Left: text */}
            <div className={styles.sol01Col}>
              <span className={styles.solNum}>01</span>
              <h3 className={styles.solTitle}>Building the pipeline</h3>
              <div className={styles.solBody}>
                <p>
                  The real shift was stopping to think about the workflow itself instead of
                  just grinding through the build. I landed on a two-model setup: Claude
                  for strategy, planning, and canonical code and design decisions; Gemini CLI
                  for the grunt work in between; then back to Claude for pixel polish,
                  code review, and anything touching deployment.
                </p>
                <p style={{ marginTop: '16px' }}>
                  Once I stopped treating every task the same way and started routing
                  intentionally, the quality and consistency of the output improved noticeably.
                </p>
              </div>
            </div>

            {/* Right: workflow diagram */}
            <div className={styles.sol02Col}>
              <figure className={styles.diagramFigure}>
                <AgenticWorkflowDiagram />
              </figure>
            </div>

          </div>

          {/* ── Sol 02 — Split variant: two text-only columns ───────────────────
              Left: Writing prompts. Right: Rethinking Figma's role.
              Right column carries no index number — numbering is per solution
              row (01/02/03), not per column; Split right is supporting text. */}
          <div className={styles.splitRow}>

            {/* Left: Writing prompts that did more work upfront */}
            <div className={styles.splitLeftCol}>
              <span className={styles.solNum}>02</span>
              <h3 className={styles.solTitle}>Writing prompts that did more work upfront</h3>
              <div className={styles.solBody}>
                <p>
                  Once I had the pipeline and the state files in place, the last piece was
                  tightening how I actually wrote prompts. Less describing what I wanted,
                  more specifying the full picture: the context, the constraints, what done
                  looked like, and what to avoid. I&rsquo;d sometimes even ask AI to pressure-test
                  my prompts before executing, to anticipate edge cases and areas of
                  confusion. The shift was from a conversational style to a more declarative
                  one: less back-and-forth, more upfront articulation.
                </p>
                <p style={{ marginTop: '16px' }}>
                  In my opinion, content designers have an edge over other disciplines when
                  it comes to prompt engineering. We spend our careers being deliberate about
                  language: choosing words precisely, building taxonomies that hold up under
                  pressure, writing instructions clear enough that someone unfamiliar can
                  act on them without guessing.
                </p>
              </div>
            </div>

            {/* Right: Rethinking Figma's role (for a solo build) */}
            <div className={styles.splitRightCol}>
              <span className={styles.solNum}>03</span>
              <h3 className={styles.solTitle}>Rethinking Figma&rsquo;s role (for a solo build)</h3>
              <div className={styles.solBody}>
                <p>
                  I started this project the way I&rsquo;d always started projects: design in
                  Figma first, then hand off to code. I even set up the Figma MCP early on,
                  using Claude to help me build out layouts and pages there before touching
                  the codebase.
                </p>
                <p style={{ marginTop: '16px' }}>
                  It didn&rsquo;t last long. Once I saw how quickly I could spin up high-fidelity
                  previews directly in code, going back to Figma started to feel like an
                  unnecessary detour. In a multidisciplinary org, Figma is essential for
                  aligning PMs, designers, and engineers around a shared source of truth,
                  governing multi-product design systems, and letting teams stress-test
                  complex flows before engineering commits.
                </p>
                <p style={{ marginTop: '16px' }}>
                  But on a solo, content-first build with no stakeholders to align and no
                  handoff to manage, that dynamic changes. Maintaining both a Figma file and
                  a live codebase meant doing the work twice, especially when DECISIONS.md
                  was already serving as my single source of truth. Once I shifted to
                  exploring directly in code, the build got faster almost immediately.
                </p>
              </div>
            </div>

          </div>

          {/* ── Sol 04 — Feature variant: Solving the context problem ────────────
              Text left / VS Code screenshot right. No reflow at any viewport.
              Image taxonomy: solution evidence with UI text → lightbox required
              per DECISIONS.md image taxonomy. Not yet implemented; flagged for
              a future session. No lightbox mechanism currently exists on this page. */}
          <div className={styles.featureRow}>

            {/* Left: text */}
            <div className={styles.featureTextCol}>
              <span className={styles.solNum}>04</span>
              <h3 className={styles.solTitle}>Solving the context problem</h3>
              <div className={styles.solBody}>
                <p>
                  Early on I was re-explaining the same decisions over and over at the start
                  of every session. It was a real time sink. I asked Claude how to handle
                  it, and the answer was simple: structured state files.
                </p>
                <p style={{ marginTop: '16px' }}>
                  BRIEF.md for the project framing, DECISIONS.md for anything already locked
                  in, STATUS.md for where things stood. Feeding those in at the start of each
                  session meant I wasn&rsquo;t starting from zero every time. It felt like
                  overhead to set up. It wasn&rsquo;t.
                </p>
              </div>
            </div>

            {/* Right: VS Code screenshot of DECISIONS.md */}
            <div className={styles.featureImgCol}>
              <Image
                src="/images/design-journal/agentic-workflow/2x_ROUNDED_decisions-markdown.png"
                alt="Screenshot of DECISIONS.md open in VS Code: a running log of locked-in design decisions, from color tokens and typography to layout and component specs."
                width={5464}
                height={6352}
                className={styles.featureDecisionsImg}
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
