# TOHKHHUI — Aurora Atlas

**Education Without Boundaries.** Free learning and local study remain available without a login. The release keeps the existing GitHub Pages setup, with source on main and the contents of site/ at the root of gh-pages.

## Experience

The previous homepage used a persistent knowledge index and a timed SVG introduction. Aurora Atlas puts the learning paths and domain grid on the first page, with a keyboard-accessible map as an alternative. A perspective-projected wolf mesh shares its artwork with the static fallback. The renderer uses Canvas 2D and needs no WebGL. Phones, reduced-motion settings and data saver can use the static version. The menu includes a pin option, account access and motion preferences.

[Previous homepage](verification/aurora/before.jpg) · [Desktop](verification/aurora/desktop.jpg) · [Phone](verification/aurora/mobile.jpg) · [Academy](verification/aurora/academy.jpg) · [Study Studio](verification/aurora/studio.jpg)

Search with Control or Command + K or slash. Use arrow keys to choose a result and Escape to close the palette. Study Studio has a local notebook, recall history, review queue, timer and focus view. Alt + F and Alt + T control focus view and timing. Browser and operating system shortcuts can take precedence.

## Maintenance

Run the following from the repository root with Python 3.10+ and Node 18+. Building uses the standard libraries only.

```sh
python3 tools/atlas/build.py
node tools/test-atlas.cjs
node tools/test-ai-learning.cjs
python3 tools/validate_video_policy.py
python3 -m http.server 8000 --directory site
```

The builder reads catalog.js, free-library.js, ai-learning.js and roadmaps.js, normalizes URLs while retaining cross-domain placements, and generates the current data bundle, static domain pages, shared shell, social metadata, sitemap and fallback SVG. Edit templates and workshop data in tools/atlas, then rebuild. When changing the order of domains update the matching configuration and assertion. The historical JSON and catalog scripts remain intact. Browser pages use the smaller active bundle. Retain archived IDs when refreshing the data. Audit new providers before updating tools/atlas/licenses.json.

The homepage counts are built directly from the catalog. The 17 domains have 430 populated topic headings and 510 distinct active resource URLs, including 180 Free AI Learning and 41 Creative Engineering resources. These totals match the prior runtime. The archive has 2,764 earlier records and 576 historical video IDs. Topic counts include cross-listings. The creative directory has 14 collections. The 15 workshop entries are published mini-lessons. Longer units can be appended to lessons.json without a limit of 350. Keep the existing order stable for deep links.

## Local release checks

The comparison used Chromium and Lighthouse 13.9.1 in mobile mode on localhost under the repository subpath. The baseline came from gh-pages at 73e1c416cce5c6bbca741fbd4b1e4455166e4033. Single runs are variable. These measurements do not represent field users.

| Measure | Previous | Aurora Atlas |
|---|---:|---:|
| Performance | 85 | 100 |
| Accessibility | 93 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 1.36 s | 1.58 s |
| Total blocking time | 594 ms | 14 ms |
| Cumulative layout shift | 0 | 0.00125 |
| Local transfer | 1,614,673 bytes | 582,168 bytes |

All 17 domain routes and seven other views were checked at 320, 390, 768, 1024, 1440 and 1920 CSS pixels. No horizontal overflow was detected. Axe reported no violations in the tested WCAG A/AA and best-practice rules across nine representative views in both themes. HTML parsing, unique IDs, internal routes, CSS syntax, JavaScript syntax, video policy metadata and catalog tests passed. Browser checks covered map controls, reduced motion, disabling WebGL, theme persistence, search, typo matching, pagination, filters, archived IDs, bookmarks, completion, journal and planner imports, session logs, focus and timer controls. Field INP, screen reader certification, physical-device testing and real account authentication remain outstanding. The subpath robots file cannot control the account-level robots policy.

## Access and safety

The active catalog audit received successful HTTP responses for 503 of 510 URLs including retries. Seven returned HTTP 403 from this environment and remain listed for manual review.

- https://docs.oracle.com/javase/tutorial/
- https://www.open.edu/openlearn/systems-thinking-hub
- https://www.open.edu/openlearn/mod/oucontent/view.php?id=2796
- https://docs.aws.amazon.com/
- https://docs.cloud.google.com/docs
- https://docs.cloud.google.com/architecture/framework/cost-optimization
- https://www.w3schools.com/html/

HTTP reachability does not establish free access. Repository licenses were screened using GitHub metadata and available README notices. License scope, media permissions, API charges and dependencies must be rechecked for each production. Some READMEs including those for Blender MCP and pixelfx suggest downloading scripts into a shell. Do not run these blindly. Review pinned versions in an isolated workspace without personal files, grant minimal permissions and require explicit approval before writes. No third-party tool was installed from the creative directory.

The redesign adds no runtime package dependencies, paid integrations or analytics. Fonts are locally hosted Latin variable subsets from Fontsource, with OFL notices. Existing public Supabase client configuration supports optional authentication and explicit snapshots. OAuth now points to the current GitHub Pages owner. Check the Supabase redirect allowlist independently before relying on cloud sign-in. The notebook is device-only with JSON export. The progress, study, history, review, theme, motion, view, pin and account keys are unchanged. The dashboard accepts v2 progress backups and the studio accepts v1 journals and review backups. No migration is needed.

## Publishing and recovery

Publish the tested site tree from main as a fast-forward commit at the root of gh-pages, preserving .nojekyll. Check the GitHub Pages build and deployment and compare public HTTP responses with the intended assets. Repository workflows for link audits and language policy are separate from the Pages deployment.

For rollback, revert the release commit on each branch, keeping intervening changes intact. Source checkpoint a25931890b5b71f4b009122969314a40d7ecb478 and Pages checkpoint 73e1c416cce5c6bbca741fbd4b1e4455166e4033 differ slightly. Restore the matching version for each branch. Verify the new Pages deployment and avoid clearing learner storage.
