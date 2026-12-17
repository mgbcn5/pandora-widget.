import { useState, useEffect } from 'react';
const pages = ['home', 'history', 'saved', 'profile'];
export function parseRoute(hash) {
  const [, page, id, from] = hash.replace(/^#/, '').split('/');
  if (page === 'chat' && id) return { activePage: 'chat', activeChatId: id, previousPage: pages.includes(from) ? from : 'home' };
  return { activePage: pages.includes(page) ? page : 'home', activeChatId: null, previousPage: 'home' };
}
export function useNavigation() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const sync = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  function go(hash) { window.location.hash = hash; setRoute(parseRoute(hash)); }
  return { ...route, navigate: page => go(`/${page}`), openConversation: (id, from) => go(`/chat/${id}/${from}`) };
}
