import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { stdin, stdout } from 'node:process';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32(buffer) {
  let bits = '';
  for (const byte of buffer) bits += byte.toString(2).padStart(8, '0');
  let output = '';
  for (let index = 0; index < bits.length; index += 5) {
    output += alphabet[parseInt(bits.slice(index, index + 5).padEnd(5, '0'), 2)];
  }
  return output;
}

function base64Url(buffer) {
  return buffer.toString('base64url');
}

function hiddenPrompt(question) {
  return new Promise((resolve) => {
    stdout.write(question);
    stdin.setRawMode?.(true);
    stdin.resume();
    let value = '';
    const onData = (chunk) => {
      const char = chunk.toString();
      if (char === '\u0003') process.exit(1);
      if (char === '\r' || char === '\n') {
        stdin.off('data', onData);
        stdin.setRawMode?.(false);
        stdout.write('\n');
        resolve(value);
      } else if (char === '\u007f' || char === '\b') {
        value = value.slice(0, -1);
      } else if (char >= ' ' && char <= '~') {
        value += char;
      }
    };
    stdin.on('data', onData);
  });
}

const password = await hiddenPrompt('Choose admin password (input hidden): ');
if (password.length < 12 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
  console.error('Password must be at least 12 characters and include uppercase, lowercase, a number and a special character.');
  process.exit(1);
}

const iterations = 310000;
const salt = randomBytes(16);
const hash = pbkdf2Sync(password, salt, iterations, 64, 'sha256');
const totpSecret = base32(randomBytes(20));
const sessionSecret = randomBytes(48).toString('base64url');
const issuer = 'Nathan Scales Marketing';
const account = 'admin';
const otpauth = 'otpauth://totp/' + encodeURIComponent(issuer + ':' + account)
  + '?secret=' + totpSecret + '&issuer=' + encodeURIComponent(issuer) + '&algorithm=SHA1&digits=6&period=30';

console.log('\nAdd these as Vercel Production environment variables (and Preview only if you need preview testing):\n');
console.log('ADMIN_PASSWORD_HASH=pbkdf2$' + iterations + '$' + base64Url(salt) + '$' + base64Url(hash));
console.log('ADMIN_TOTP_SECRET=' + totpSecret);
console.log('ADMIN_SESSION_SECRET=' + sessionSecret);
console.log('\nAdd the authenticator account by entering this secret manually in Google Authenticator:');
console.log(totpSecret);
console.log('\nIssuer: ' + issuer + ' | Account: ' + account);
console.log('Setup URI (keep private): ' + otpauth);
