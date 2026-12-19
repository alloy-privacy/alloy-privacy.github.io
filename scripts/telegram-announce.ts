import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  buildTelegramPayload,
  extractLatestReleaseData,
  formatTelegramMarkdownV2,
} from '../lib/telegram-announcement.ts';

function readArgValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1 || index + 1 >= process.argv.length) {
    return undefined;
  }
  return process.argv[index + 1];
}

function main() {
  const baseUrl = process.env.SITE_BASE_URL || undefined;
  const chatId = process.env.TELEGRAM_CHAT_ID || '@alloy_v1';
  const payloadPath = readArgValue('--output') || process.env.PAYLOAD_PATH;
  const limitArg = readArgValue('--highlights');
  const highlightLimit: 4 | 5 = limitArg === '4' ? 4 : 5;

  const releaseData = extractLatestReleaseData({
    baseUrl,
    highlightLimit,
  });

  const messageText = formatTelegramMarkdownV2(releaseData);
  const payload = buildTelegramPayload(chatId, messageText);

  if (payloadPath) {
    const resolved = resolve(payloadPath);
    mkdirSync(dirname(resolved), { recursive: true });
    writeFileSync(resolved, JSON.stringify(payload), 'utf8');
  }

  console.log('=== Telegram Release Announcement Preview ===');
  console.log(`Version: ${releaseData.version}`);
  console.log(`Article URL: ${releaseData.articleUrl}`);
  console.log(`Character Count: ${messageText.length}`);
  console.log('--- MarkdownV2 Body ---');
  console.log(messageText);
  console.log('=== End Preview ===');
}

main();
