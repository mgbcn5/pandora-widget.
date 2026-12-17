import { test, expect } from 'vitest';
import { parseRoute } from '../hooks/useNavigation';
test('restores direct page links',()=>expect(parseRoute('#/saved').activePage).toBe('saved'));
test('restores chat and originating page',()=>expect(parseRoute('#/chat/abc/history')).toEqual({activePage:'chat',activeChatId:'abc',previousPage:'history'}));
test('unknown routes return home',()=>expect(parseRoute('#/unknown').activePage).toBe('home'));
