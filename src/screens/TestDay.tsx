import type { ComponentChildren } from 'preact';
import { Legal } from '../ui/Account';
import { Emoji, Icon, Title } from '../ui/bits';

const GOV = 'https://www.gov.uk/life-in-the-uk-test', TSO = 'https://www.officiallifeintheuk.co.uk';
const site = (href: string) => new URL(href).hostname.replace(/^www\./, '');
/** A link out of the app: opens separately and always shows where it really goes. */
const Out = ({ href, title, text }: { href: string; title: string; text?: string }) => (
  <li><a href={href} target="_blank" rel="noopener noreferrer"><span class="grow"><b>{title}</b><small>{text && <>{text} · </>}{site(href)}</small></span><Icon name="next" /><span class="sr"> (opens in a new tab)</span></a></li>
);

const DAY: { when: string; emoji: string; title: string; text: ComponentChildren }[] = [
  { when: 'Before you leave', emoji: '🪪', title: 'Pick up your ID', text: <>Take <b>the same ID you booked with</b>, the original and not a copy or screenshot. An eVisa is checked by its share code. Children, family and friends can’t come into the centre.</> },
  { when: 'At the time in your email', emoji: '🚪', title: 'Arrive', text: <>Checks take about 30 minutes, and you could be there <b>up to 2 hours</b> in all. Coming at the wrong time can mean losing the test and the fee.</> },
  { when: 'Check-in', emoji: '🔐', title: 'Security, the same for everyone', text: <>Staff check your ID and take your photo. Coats, hoodies, caps and scarves come off, you show your sleeves, and a handheld detector is passed over you. Phone, smartwatch, notes and belongings go in a locker. It is routine, not a sign that anything is wrong. Religious coverings may get an extra check: ask early if you’d like a private room.</> },
  { when: '45 minutes', emoji: '🖥️', title: 'The test', text: <>You sit at a computer showing your name and some instructions. You can <b>flag a question and come back to it</b>. The room has cameras that also record sound.</> },
  { when: 'Afterwards', emoji: '✉️', title: 'Your result, by email', text: <>There is a short survey, which is optional. The email with your result has a <b>Unique Reference Number</b>. Keep it: your application needs it. It is in your booking account too.</> },
];

export function TestDay() {
  return (
    <div class="testday">
      <Title sub="Knowing what is coming makes a new place feel less new. Here is the whole day, from booking to result.">Your test day</Title>
      <dl class="terms"><div><dt>Questions</dt><dd>24</dd></div><div><dt>Minutes</dt><dd>45</dd></div><div><dt>To pass</dt><dd>18</dd></div><div><dt>Fee</dt><dd>£50</dd></div></dl>
      <p>Every question comes from the official Guide for New Residents, and a pass never expires.</p>
      <div class="split">
        <section class="book"><h2>Book your test</h2>
          <p>Online, at least 3 days ahead, at one of over 30 centres across the UK.</p>
          <a class="btn main" href={GOV} target="_blank" rel="noopener noreferrer">Book on GOV.UK<span class="sr"> (opens in a new tab)</span></a>
          <p class="soft"><b>gov.uk/life-in-the-uk-test</b> is the only official government service for booking. Start there: other sites that offer to book for you are not the official service.</p>
          <h3>Have these ready</h3>
          <ul class="bullets"><li>An email address, and a debit or credit card</li><li>Your ID. <b>The name on the booking must match it exactly</b></li></ul>
          <details><summary>Which ID is accepted?</summary><ul class="bullets"><li>An eVisa share code. Choose the “anything else” reason; the code starts with S</li><li>A valid passport</li><li>An EU, EEA or Swiss identity card</li><li>A travel document with a photo, but not an emergency one</li></ul></details>
          <details><summary>Do I need the test? Can I get adjustments?</summary><p>You don’t need it if you are under 18, are 65 or over, or have passed it before. The same goes for a long-term physical or mental condition, with the exemption form or a doctor’s letter.</p><p>If you have a disability, you can ask for adjustments when you book.</p></details>
          <details><summary>What if my plans change?</summary><p>Cancel at least 3 days (72 hours) before the test to get a refund. There is none for bringing the wrong ID, being late or being ill.</p></details>
        </section>
        <section class="goes"><h2>How the day goes</h2>
          <ol class="journey">{DAY.map((d, i) => <li key={d.title} class={`ch${i + 1}`}><Emoji e={d.emoji} /><div><p class="kicker">{d.when}</p><h3>{d.title}</h3><p>{d.text}</p></div></li>)}</ol>
          <p class="ifnot"><b>If it isn’t a pass this time,</b> you can book again as often as you need, paying each time.</p>
        </section>
        <section><h2>Staying calm</h2>
          <p class="soft">Our own suggestions, based on how the test works.</p>
          <ul class="bullets">
            <li>You have nearly 2 minutes a question. There is time to read each one twice.</li>
            <li>You can miss 6 and still pass, so one hard question decides nothing.</li>
            <li>Answer the ones you are sure of first. Flag the rest and go back.</li>
            <li>When it asks “Which TWO”, choose exactly two.</li>
            <li>Put your ID in your bag the evening before.</li>
            <li>Try a practice test here with the same clock, your phone away and nobody helping.</li>
          </ul>
          <a class="btn" href="#/mock">Go to the practice test</a>
        </section>
      </div>
      <section class="official"><h2>Official links</h2>
        <ul class="rows cols">
          <Out href={GOV} title="Book the test" text="The official service" />
          <Out href={`${GOV}/what-happens-test`} title="What happens at the test" />
          <Out href="https://www.lituktestbooking.co.uk/lituk-web/login" title="Manage a booking" text="Sign in" />
          <Out href={`${GOV}/cancellations-refunds-complaints`} title="Cancel, or ask for a refund" />
          <Out href={`${TSO}/shop`} title="The handbook and study materials" text="TSO, the official publisher" />
          <Out href={`${TSO}/what-expect-day-your-life-uk-test`} title="Guide to the test day" text="TSO, the official publisher" />
        </ul>
        <p><b>Helpline:</b> <a href="tel:08000154245">0800 015 4245</a>, Monday to Friday, 8am to 8pm, or <a href="mailto:support@lituk.psionline.com">support@lituk.psionline.com</a></p>
        <p class="soft">Checked 23 December 2026; GOV.UK has the latest word.</p>
        <Legal />
      </section>
    </div>
  );
}
