// Membuat proyek Android secara otomatis bila folder android/ belum ada,
// lalu memastikan izin mikrofon (untuk fitur Suara) terpasang.
// Dijalankan otomatis oleh "npm install" / "npm ci" lewat skrip postinstall.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

if (!existsSync('android')) {
  console.log('> Membuat proyek Android...');
  run('npx cap add android');
  console.log('> Membuat ikon dan splash screen...');
  run('npx capacitor-assets generate --android');
}

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
if (existsSync(manifestPath)) {
  let xml = readFileSync(manifestPath, 'utf8');
  if (!xml.includes('android.permission.RECORD_AUDIO')) {
    const anchor = '<uses-permission android:name="android.permission.INTERNET" />';
    if (!xml.includes(anchor)) {
      throw new Error('Baris izin INTERNET tidak ditemukan di AndroidManifest.xml');
    }
    xml = xml.replace(
      anchor,
      anchor +
        '\n    <uses-permission android:name="android.permission.RECORD_AUDIO" />' +
        '\n    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />' +
        '\n    <uses-feature android:name="android.hardware.microphone" android:required="false" />'
    );
    writeFileSync(manifestPath, xml);
    console.log('> Izin mikrofon ditambahkan.');
  }
}
