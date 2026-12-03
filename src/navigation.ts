
export type ScreenName =
  | 'onboarding' | 'interests' | 'subscription'
  | 'login' | 'signup' | 'code' | 'settings'
  | 'chats' | 'chat' | 'empty' | 'feedback'
  | 'search' | 'results' | 'filter'
  | 'shop' | 'product' | 'bag' | 'checkout'
  | 'events' | 'map' | 'mapDetail';

export type NavProps = { go: (name: ScreenName) => void };
