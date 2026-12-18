import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_NAME,
  NORMAL_CALL_NUMBER,
  NORMAL_CALL_URL,
  REGISTRATION_PROMO_CODE,
  REGISTRATION_URL,
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_DIRECT_URL,
} from './config';
import { TRANSLATIONS } from './i18n';
import { getCommentsForLang } from '../data/comments';

test('config exposes exact requested brand, registration link, WhatsApp, normal call, and channel URLs', () => {
  assert.equal(BRAND_NAME, 'FRUSAHUB');
  assert.equal(REGISTRATION_PROMO_CODE, '2532');
  assert.equal(REGISTRATION_URL, 'https://furusaweb.com/page/reg-promo.php?promo=2532');
  assert.ok(WHATSAPP_DIRECT_URL.startsWith('https://wa.me/254727205208?text='));
  assert.ok(decodeURIComponent(WHATSAPP_DIRECT_URL).includes('Frusahub'));
  assert.equal(NORMAL_CALL_NUMBER, '0681356149');
  assert.equal(NORMAL_CALL_URL, 'tel:0681356149');
  assert.equal(
    WHATSAPP_CHANNEL_URL,
    'https://whatsapp.com/channel/0029Vb9KLCw7tkj4YJ9E6U0N'
  );
});

test('no translation or comment still contains the old Frusaweb brand name', () => {
  for (const [lang, dict] of Object.entries(TRANSLATIONS)) {
    for (const [key, val] of Object.entries(dict)) {
      if (typeof val === 'string') {
        assert.ok(
          !/frusaweb/i.test(val),
          `Found lingering Frusaweb in translations.${lang}.${key}: ${val}`
        );
      }
    }
    assert.ok(dict.contactNormalCallBtn.length > 0, `Missing contactNormalCallBtn for ${lang}`);
  }
  assert.equal(TRANSLATIONS.sw.contactNormalCallBtn, 'Wasiliana nasi kawaida');

  for (const lang of ['sw', 'en', 'fr', 'ar', 'pt', 'de', 'es'] as const) {
    for (const c of getCommentsForLang(lang)) {
      assert.ok(
        !/frusaweb/i.test(c.text),
        `Found lingering Frusaweb in ${lang} comment: ${c.text}`
      );
    }
  }
});
