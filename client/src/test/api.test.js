import { test, expect, vi, afterEach } from 'vitest';
import { askPandora } from '../api';
afterEach(() => vi.unstubAllGlobals());
test('returns a chat reply and sends history', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ok:true,json:async()=>({reply:'Hello!'})});
  vi.stubGlobal('fetch',fetchMock);
  const history = [{role:'user',text:'Earlier'}];
  expect(await askPandora('Hi',history)).toBe('Hello!');
  expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({message:'Hi',history});
});
test('displays backend errors', async () => {
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false,json:async()=>({error:'Usage limit'})}));
  await expect(askPandora('Hi')).rejects.toThrow('Usage limit');
});
