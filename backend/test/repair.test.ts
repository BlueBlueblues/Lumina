import { describe,it,expect,vi } from 'vitest';
import { validateEvidence,dateSupport,relationIsPossible,pruneUnanchoredContextualClaims } from '../src/services/evidence-validation.js';
import { sentenceSources,renderSelection,streamGroundedText } from '../src/services/grounded-writing.js';
import { deepSeek } from '../src/providers/deepseek.provider.js';
import { memorySyncSchema } from '../src/schemas/memory.schema.js';
import type { EvidenceMemory,EvidenceResult } from '../src/schemas/evidence.schema.js';
const m:EvidenceMemory={id:'home',date:'2025-10-03',title:'看书',generated:'去北海道滑雪',sources:[{field:'user_note',text:'那天在家看书。',origin:'user'},{field:'record_date',text:'2025-10-03',origin:'metadata'}]};
const r:EvidenceResult={clues:[{id:'c',text:'和小周去北海道滑雪'}],comparisons:[{memoryId:'home',clueId:'c',status:'conflict',sources:[{field:'user_note',quote:'那天在家看书。'},{field:'record_date',quote:'2025-10-03'}]}],clarification:null};
describe('diagnosed evidence regressions',()=>{
 it('downgrades unrelated activities and dates to unknown',()=>{const result=validateEvidence(r,[m],'2026-11-17');expect(result.comparisons[0]?.status).toBe('unknown');expect(result.comparisons[0]?.sources).toEqual([]);});
 it('allows explicit sunny weather to conflict with remembered rain',()=>expect(relationIsPossible('好像下雨了','全程晴天','conflict')).toBe(true));
 it('accepts a direct relevant negation',()=>expect(relationIsPossible('当时下雨了','全程晴天，没有下雨。','conflict')).toBe(true));
 it('does not treat another topic’s negation as a conflict',()=>expect(relationIsPossible('和小林在一起','和小林去了河边，没有下雨。','conflict')).toBe(false));
 it('does not approve a negated claim as positive support',()=>expect(relationIsPossible('去了河边','没有去河边。','supported')).toBe(false));
 it('checks years deterministically',()=>{expect(dateSupport('去年（约2025年）','2025-09-25','2026-11-17')).toBe('supported');expect(dateSupport('去年（约2025年）','2024-09-25','2026-11-17')).toBe('conflict');expect(dateSupport('和小林在一起','2025-09-25','2026-11-17')).toBeNull();});
 it('checks month and day instead of just the year',()=>{expect(dateSupport('2025年9月25日','2025-09-18','2026-11-17')).toBe('conflict');expect(dateSupport('9月25日','2025-09-25','2026-11-17')).toBe('supported');});
 it('rejects an inconsistent model year',()=>expect(dateSupport('去年（约2024年）','2024-09-25','2026-11-17')).toBeNull());
 it('fills missing calendar checks from existing metadata',()=>{const x=validateEvidence({clues:[{id:'d',text:'去年（约2025年）'}],comparisons:[],clarification:null},[m],'2026-11-17');expect(x.comparisons[0]?.status).toBe('supported');});
});
describe('grounded source-only writing',()=>{
 it('preserves entire negative sentences and rejects invented source IDs',()=>{const s=sentenceSources(['我没有拍照。白鹭站在浅水里。']);expect(renderSelection(s,['s0','invented'])).toBe('我没有拍照。');});
 it('emits source sentences before the model stream finishes',async()=>{let finished=false;const spy=vi.spyOn(deepSeek,'streamText').mockImplementation(async function*(){yield '{"selected":["s0"';yield ',"s1"]}';finished=true;});const stream=streamGroundedText(sentenceSources(['第一句。第二句。']));const first=await stream.next();expect(first.value?.type).toBe('sentence');expect(finished).toBe(false);const rest=[];for await(const e of stream)rest.push(e);expect(rest.at(-1)).toMatchObject({type:'done',text:'第一句。\n第二句。'});spy.mockRestore();});
});
describe('source sync contract',()=>{
 it('accepts originals separately from generated content',()=>{const parsed=memorySyncSchema.parse({id:'r',title:'',content:'生成正文',original:{version:1,note:'原话',extra:'补充',chat:[{role:'me',text:'第二句'},{role:'it',text:'AI回复'}]},tags:[],aiFacts:[],hasPhoto:false,createdAt:1,updatedAt:1,revision:0,deviceId:'9e10848a-3a88-4c6c-b829-07cf2ca43719'});expect(parsed.original?.chat).toHaveLength(2);});
});

describe('expanded temporal and semantic opposition verification', () => {
  it('verifies seasonal and dekad temporal clues deterministically', () => {
    expect(dateSupport('去年秋天', '2025-09-25', '2026-11-22')).toBe('supported');
    expect(dateSupport('去年春天', '2025-09-25', '2026-11-22')).toBe('conflict');
    expect(dateSupport('9月下旬', '2025-09-25', '2026-11-22')).toBe('supported');
    expect(dateSupport('9月上旬', '2025-09-25', '2026-11-22')).toBe('conflict');
  });

  it('recognizes multi-dimensional semantic oppositions beyond rain/sun', () => {
    expect(relationIsPossible('那天是白天去的', '深夜才到那里', 'conflict')).toBe(true);
    expect(relationIsPossible('当时独自一人', '和小林一起同行', 'conflict')).toBe(true);
    expect(relationIsPossible('周围很安静', '街上非常喧闹嘈杂', 'conflict')).toBe(true);
    expect(relationIsPossible('当时独自一人', '和小林一起同行', 'supported')).toBe(false);
  });

  it('does not misclassify 特别/未来 as negations and catches 不在', () => {
    expect(relationIsPossible('和小林去河边', '今天特别开心，和小林去了河边。', 'supported')).toBe(true);
    expect(relationIsPossible('在河边散步', '聊了很多未来的打算，在河边散步到很晚。', 'supported')).toBe(true);
    expect(relationIsPossible('小林在场', '那天小林不在。', 'supported')).toBe(false);
  });

  it('handles cross-year winter, half-year, Chinese months, and avoids festival mis-matching', () => {
    expect(dateSupport('去年冬天', '2026-01-15', '2026-11-26')).toBe('supported');
    expect(dateSupport('去年冬天', '2025-12-20', '2026-11-26')).toBe('supported');
    expect(dateSupport('去年冬天', '2025-01-15', '2026-11-26')).toBe('conflict');
    expect(dateSupport('去年上半年', '2025-11-03', '2026-11-26')).toBe('conflict');
    expect(dateSupport('去年上半年', '2025-04-12', '2026-11-26')).toBe('supported');
    expect(dateSupport('去年三月', '2025-03-10', '2026-11-26')).toBe('supported');
    expect(dateSupport('去年三月', '2025-07-01', '2026-11-26')).toBe('conflict');
    expect(dateSupport('去年中秋', '2025-11-28', '2026-11-26')).toBeNull();
  });

  it('does not let negation bleed across commas into affirmative clauses', () => {
    expect(relationIsPossible('和小林看晚霞', '全程没下雨，后来和小林看了晚霞。', 'supported')).toBe(true);
    expect(relationIsPossible('去了河边', '今天没去河边。', 'supported')).toBe(false);
  });

  it('parses Markdown-fenced JSON cleanly in streamGroundedText', async () => {
    const spy = vi.spyOn(deepSeek, 'streamText').mockImplementation(async function* () {
      yield '```json\n{"selected":["s1"';
      yield ',"s0"]}\n```';
    });
    const events = [];
    for await (const ev of streamGroundedText(sentenceSources(['第一句。第二句。']))) {
      events.push(ev);
    }
    expect(events.at(-1)).toMatchObject({ type: 'done', text: '第一句。\n第二句。', sourceMode: 'extractive' });
    spy.mockRestore();
  });

  it('prunes unanchored contextual date/companion matches when all core clues are unknown', () => {
    const clues = [{ id: 'c1', text: '记录时间：今年4月' }, { id: 'c2', text: '和小林一起' }, { id: 'c3', text: '去巴黎埃菲尔铁塔' }];
    const comps = [
      { memoryId: 'unrelated', clueId: 'c1', status: 'supported' as const, sources: [{ field: 'record_date', quote: '2026-04-27' }] },
      { memoryId: 'unrelated', clueId: 'c2', status: 'supported' as const, sources: [{ field: 'user_note', quote: '和小林去植物园' }] },
      { memoryId: 'unrelated', clueId: 'c3', status: 'unknown' as const, sources: [] },
    ];
    const pruned = pruneUnanchoredContextualClaims(clues, comps, '2026-12-06');
    expect(pruned).toBe(2);
    expect(comps.every((c) => c.status === 'unknown' && c.sources.length === 0)).toBe(true);
  });

  it('keeps contextual matches when at least one core clue has conflict or support, and leaves pure date/companion queries intact', () => {
    const clues = [{ id: 'c1', text: '和小林在一起' }, { id: 'c2', text: '在河边看晚霞' }];
    const conflictComps = [
      { memoryId: 'm_conf', clueId: 'c1', status: 'supported' as const, sources: [{ field: 'user_note', quote: '和小林聊天' }] },
      { memoryId: 'm_conf', clueId: 'c2', status: 'conflict' as const, sources: [{ field: 'user_note', quote: '没有去河边' }] },
    ];
    expect(pruneUnanchoredContextualClaims(clues, conflictComps, '2026-12-06')).toBe(0);
    expect(conflictComps[0]?.status).toBe('supported');

    const pureContextual = [{ id: 'd1', text: '记录时间：今年5月' }];
    const pureComps = [{ memoryId: 'm1', clueId: 'd1', status: 'supported' as const, sources: [{ field: 'record_date', quote: '2026-05-11' }] }];
    expect(pruneUnanchoredContextualClaims(pureContextual, pureComps, '2026-12-06')).toBe(0);
    expect(pureComps[0]?.status).toBe('supported');
  });
});
