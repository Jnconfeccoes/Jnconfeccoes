import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { reviewWall } from '../src/components/review-wall.js';
import { home } from '../src/pages/home.js';
import { footer } from '../src/components/shared.js';

test('mural mantém os oito projetos com descrições, sem depoimentos ou autores', async()=>{
 const html=reviewWall();
 const photos=[...html.matchAll(/src="(\/assets\/images\/reviews\/[^\"]+)"/g)].map(match=>match[1]);
 const unique=[...new Set(photos)];
 assert.equal(unique.length,8);
 assert.equal(photos.length,16); // second copy makes each animated lane loop continuously
 assert.equal((html.match(/class="review-description"/g)||[]).length,16);
 assert.doesNotMatch(html,/depoimento|fictício|review-author|blockquote/i);
 assert.equal((html.match(/aria-hidden="true" inert/g)||[]).length,3);
 await Promise.all(unique.map(path=>access(new URL('..'+path,import.meta.url))));
});

test('contato oferece o e-mail informado por um link mailto',()=>{
 const html=home([])+footer();
 assert.match(html,/href="mailto:jnconfeccoes02@gmail\.com"/);
 assert.match(html,/Enviar e-mail/);
 assert.equal((html.match(/id="contato"/g)||[]).length,1);
 assert.equal((html.match(/class="button instagram-button"/g)||[]).length,1);
});
