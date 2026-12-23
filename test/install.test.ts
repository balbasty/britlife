import { describe, expect, it } from 'vitest';
import { detect, type Device } from '../src/lib/install';

const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)', IPAD = 'Mozilla/5.0 (iPad; CPU OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', KIT = 'AppleWebKit/605.1.15 (KHTML, like Gecko)', BLINK = 'AppleWebKit/537.36 (KHTML, like Gecko)', WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', DROID = 'Mozilla/5.0 (Linux; Android 10; K)';
const cases: [string, string, number, Device, boolean][] = [
  ['iPhone Safari', `${IOS} Version/18.6 Mobile/15E148 Safari/604.1`, 5, 'iphone', true],
  ['iPhone Safari 26', `${IOS} Version/26.0 Mobile/15E148 Safari/604.1`, 5, 'iphone', true],
  ['iPad Safari, as a Mac', `${MAC} ${KIT} Version/18.6 Safari/605.1.15`, 5, 'ipad', true],
  ['iPad Safari, mobile site', `${IPAD} Version/18.6 Mobile/15E148 Safari/604.1`, 5, 'ipad', true],
  ['Mac Safari', `${MAC} ${KIT} Version/18.6 Safari/605.1.15`, 0, 'mac', false],
  ['iPhone Chrome', `${IOS} CriOS/139.0.7258.76 Mobile/15E148 Safari/604.1`, 5, 'ios-other', true],
  ['iPad Chrome, as a Mac', `${MAC} ${KIT} CriOS/139 Version/11.1.1 Safari/605.1.15`, 5, 'ios-other', true],
  ['iPhone Edge', `${IOS} Version/18.0 EdgiOS/139.0.3405.86 Mobile/15E148 Safari/604.1`, 5, 'ios-other', true],
  ['iPhone Firefox', `${IOS} FxiOS/141.0 Mobile/15E148 Safari/605.1.15`, 5, 'ios-other', true],
  ['iPad Firefox, as a Mac', `Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:141.0) ${KIT} FxiOS/141.0 Safari/605.1.15`, 5, 'ios-other', true],
  ['Instagram on iPhone', `${IOS} Mobile/22G86 Instagram 390.0.0.28.85 (iPhone15,2; iOS 18_6; en_GB; en-GB; scale=3.00; 1179x2556)`, 5, 'inside', true],
  ['Facebook on iPhone', `${IOS} Mobile/22G86 [FBAN/FBIOS;FBAV/525.0.0.53.107;FBBV/757]`, 5, 'inside', true],
  ['Google app on iPhone', `${IOS} GSA/380.0.788 Mobile/15E148 Safari/604.1`, 5, 'inside', true],
  ['any other app on iPhone', `${IOS} Mobile/15E148`, 5, 'inside', true],
  ['Android Chrome', `${DROID} ${BLINK} Chrome/139.0.0.0 Mobile Safari/537.36`, 5, 'android', false],
  ['Android Edge', `${DROID} ${BLINK} Chrome/139.0.0.0 Mobile Safari/537.36 EdgA/139.0.0.0`, 5, 'android', false],
  ['Samsung Internet', `${DROID} ${BLINK} SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36`, 5, 'samsung', false],
  ['Android Firefox', 'Mozilla/5.0 (Android 15; Mobile; rv:141.0) Gecko/141.0 Firefox/141.0', 5, 'android-firefox', false],
  ['Facebook on Android', `Mozilla/5.0 (Linux; Android 14; SM-S911B Build/UP1A; wv) ${BLINK} Version/4.0 Chrome/138.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/520.0;]`, 5, 'inside', false],
  ['web view on Android', `Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP2A; wv) ${BLINK} Version/4.0 Chrome/138.0.0.0 Mobile Safari/537.36`, 5, 'inside', false],
  ['Windows Chrome with a touch screen', `${WIN} ${BLINK} Chrome/139.0.0.0 Safari/537.36`, 10, 'computer', false],
  ['Windows Edge', `${WIN} ${BLINK} Chrome/139.0.0.0 Safari/537.36 Edg/139.0.0.0`, 0, 'computer', false],
  ['Mac Chrome', `${MAC} ${BLINK} Chrome/139.0.0.0 Safari/537.36`, 0, 'computer', false],
  ['Windows Firefox', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:141.0) Gecko/20100101 Firefox/141.0', 0, 'computer-firefox', false],
  ['Mac Firefox', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:141.0) Gecko/20100101 Firefox/141.0', 0, 'computer-firefox', false],
];
describe('which steps to show', () => { for (const [name, ua, touch, device, ios] of cases) it(name, () => { expect(detect(ua, touch)).toEqual({ device, ios }); }); });
