import { available } from '../lib/sync';
import { Icon, Title } from '../ui/bits';
const Doi = ({ d, children }: { d: string; children: string }) => <a href={`https://doi.org/${d}`} rel="noreferrer">{children}</a>;
export function How() {
  return (
    <div class="how">
      <a class="backlink" href="#/settings"><Icon name="back" size={20} /> Settings</a>
      <Title sub="What the app asks of you, and why.">How this works</Title>
      <section><h2>You remember by remembering</h2><p>Every lesson turns to questions straight after the facts. Trying to recall something strengthens it more than reading it again, and more so when you see the right answer afterwards. This is among the best supported findings in the field (<Doi d="10.1037/a0037559">Rowland, 2014</Doi>; <Doi d="10.3389/feduc.2021.581216">Donoghue &amp; Hattie, 2021</Doi>).</p></section>
      <section><h2>Gaps do the work</h2><p>Facts come back after a day, then several days, then weeks. Spacing out attempts beats cramming them together (<Doi d="10.1007/s10648-020-09572-8">Latimier and colleagues, 2021</Doi>). The dates are set by FSRS, an open scheduling method that estimates how well each fact is holding. Tapping Guess or Sure helps it, and is optional.</p></section>
      <section><h2>Similar things, side by side</h2><p>Reviews mix themes, and Mix-ups puts look-alikes together. Mixing seems to help most when things are easily confused, and less or not at all for some other material (<Doi d="10.1037/bul0000209">Brunmair &amp; Richter, 2019</Doi>), so lessons themselves stay on one theme.</p></section>
      <section><h2>Pictures, places and dates</h2><p>Each fact has a cue to picture, and where possible a spot on the map and on the timeline. Linking a new fact to something you can see or already know generally helps. The particular images here are our own and have not been tested, so swap in your own whenever a better one comes to mind.</p></section>
      <section><h2>Short on purpose</h2><p>Lessons hold three to five facts, one on screen at a time, so there is little to juggle. The studies above mostly describe averages across students, not you: if something doesn’t suit you, skip it.</p></section>
      <section><h2>The pass estimate</h2><p>It combines the chance you still recall each fact with the chance of a lucky guess on the rest, then works out how often that adds up to 18 out of 24. It has not been checked against real test results.</p></section>
      <section><h2>“Since the handbook”</h2><p>The test is based on the official handbook, and some of it has dated. Where the world has moved on, the fact shows what the handbook says, which is what to answer, and what is true now.</p></section>
      <section><h2>Unofficial</h2><p>This app is not connected to the Home Office or the test provider. The wording and questions are our own, and may contain mistakes. It is a companion to the official handbook, <cite>Life in the United Kingdom: A Guide for New Residents</cite>, not a substitute for it. Book the test only through GOV.UK: <a href="#/test-day">Your test day</a> has the official links and what to expect.</p></section>
      <section><h2>Your privacy</h2><p>No account needed, no tracking, no cookies. Progress stays in this browser unless you save a copy yourself{available && ' or choose to sync'}. Other pages on this site’s address share the same browser storage, so any of them could in principle read it.</p>{available && <p>If you turn on sync, a copy goes straight from your browser to a hidden folder in your own Google Drive. The app can use that folder and nothing else in your account. The sign-in lasts about an hour and is never saved. Google can read the copy unless you lock it with a passphrase.</p>}</section>
    </div>
  );
}
