const { test } = require('node:test');
const assert = require('node:assert/strict');
const maskUrl = require('../middleware/maskUrl.js');

const cases = [
	['/auth/google/callback?state=secret&code=secret&scope=email', '/auth/google/callback?state=<SECURED>&code=<SECURED>&scope=email'],
	['https://example.test/verify?%74oken=a&Token=b&sort=a%26b', 'https://example.test/verify?%74oken=<SECURED>&Token=<SECURED>&sort=a%26b'],
	['/api?id=secret&session=id&count=3', '/api?id=<SECURED>&session=id&count=3'],
	['/api?success=true&session_id=secret', '/api?success=true&session_id=<SECURED>'],
	['/geo?state=CA&id=32&q=a+b&q=a%20b&flag&&', '/geo?state=CA&id=32&q=a+b&q=a%20b&flag&&'],
	['/bad?x=%&password=y&z=q=r', '/bad?x=%&password=<SECURED>&z=q=r'],
	['/benefits/stella-mod-plus/receive/u/x/captcha', '/benefits/stella-mod-plus/receive/u/<SECURED>/captcha'],
	['https://example.test/api/v2/stella-mod-plus/benefits/receive/u/x/download', 'https://example.test/api/v2/stella-mod-plus/benefits/receive/u/<SECURED>/download'],
];

for (const [url, expected] of cases) {
	test(url, () => assert.equal(maskUrl(url), expected));
}
