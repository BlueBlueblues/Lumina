import { describe,expect,it } from 'vitest';
import { recordToMemory,memoryToRecord,syncFieldsChanged } from '../../frontend/src/storage/record-codec.js';
import { deriveVaultKey, encryptMemoryPayload, decryptMemoryPayload } from '../../frontend/src/sync/e2ee.js';
const row={id:'a',ts:'2025-09-25T12:00:00Z',kind:'text',note:'第一句',extra:'额外原话',chat:[{role:'me',text:'第一句'},{role:'it',text:'问句',question:'然后呢？'},{role:'me',text:'第二句'}],final:'整理正文'};
describe('stable sync codec and provenance',()=>{
 it('round-trips full original turns and supplement across devices',()=>{const memory=recordToMemory(row,null,'device');const remote=memoryToRecord(memory,null);expect(remote.chat).toEqual(row.chat);expect(remote.note).toBe(row.note);expect(remote.extra).toBe(row.extra);expect(remote.thumb).toBeNull();});
 it('does not repeatedly sync absent optional fields',()=>{const m=recordToMemory({...row,note:'',extra:'',chat:[]},null,'device');expect(syncFieldsChanged({...m,mood:null,supplement:null},{...m,mood:undefined,supplement:undefined})).toBe(false);});
 it('ignores JSONB object key ordering',()=>{const m=recordToMemory(row,null,'device');const original={chat:m.original.chat,extra:m.original.extra,note:m.original.note,version:1};expect(syncFieldsChanged({...m,original},m)).toBe(false);});
 it('syncs a second oral account and restores both accounts from cleartext and ciphertext', async () => {
   const first = { id: 'os_a', speaker: '外婆', recordedAt: '2025-09-25',
     answers: { whoTook: '舅舅', whoElse: '妈妈', vivid: '竹篮' }, note: '那天下雨。' };
   const second = { id: 'os_b', speaker: '妈妈', recordedAt: '2025-09-26',
     answers: { whoTook: '爸爸', whoElse: '小林', vivid: '青石桥' }, note: '那天没下雨。', mood: { label: '乐' } };
   const oral = { ...row, kind: 'oral', thumb: 'local-photo', oralStories: [first] };
   const before = recordToMemory(oral, null, 'device');
   const after = recordToMemory({ ...oral, oralStories: [first, second] }, before, 'device');
   expect(syncFieldsChanged(before, after)).toBe(true);
   expect(syncFieldsChanged({ ...after, original: before.original }, after)).toBe(true);
   expect(after.content).toContain('妈妈 · 2025-09-26');
   expect(after.content).toContain('青石桥');
   const key = await deriveVaultKey('test-only passphrase');
   const envelope = await encryptMemoryPayload(after, key);
   expect(envelope.original).toBeUndefined();
   expect(JSON.stringify(envelope)).not.toContain('那天没下雨');
   for (const memory of [after, await decryptMemoryPayload(envelope, key)]) {
     const restored = memoryToRecord(JSON.parse(JSON.stringify(memory)), null);
     expect(restored.kind).toBe('oral');
     expect(restored.oralStories).toEqual([first, second]);
   }
   const legacy = recordToMemory(row, null, 'device');
   expect(memoryToRecord(legacy, oral).oralStories).toEqual([first]);
   const photo = memoryToRecord(recordToMemory({ ...row, kind: 'photo', oralStories: [first] }, null, 'device'), null);
   expect(photo.kind).toBe('photo');
   expect(photo.final).toBe(row.final);
   expect(photo.oralStories).toEqual([first]);
 });
});
