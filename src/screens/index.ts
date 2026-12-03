import type { ComponentType } from 'react';
import type { ScreenName } from '../navigation';
import OnboardingScreen from './OnboardingScreen';
import InterestsScreen from './InterestsScreen';
import SubscriptionScreen from './SubscriptionScreen';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';
import ConfirmCodeScreen from './ConfirmCodeScreen';
import SettingsScreen from './SettingsScreen';
import ChatsScreen from './ChatsScreen';
import ChatScreen from './ChatScreen';
import EmptyStateScreen from './EmptyStateScreen';
import FeedbackScreen from './FeedbackScreen';
import SearchScreen from './SearchScreen';
import SearchResultsScreen from './SearchResultsScreen';
import FilterScreen from './FilterScreen';
import ShopHomeScreen from './ShopHomeScreen';
import ProductScreen from './ProductScreen';
import BagScreen from './BagScreen';
import CheckoutScreen from './CheckoutScreen';
import EventsScreen from './EventsScreen';
import MapScreen from './MapScreen';
import MapDetailScreen from './MapDetailScreen';

export const SCREENS: { name: ScreenName; component: ComponentType<any> }[] = [
  { name: 'onboarding', component: OnboardingScreen },
  { name: 'interests', component: InterestsScreen },
  { name: 'subscription', component: SubscriptionScreen },
  { name: 'login', component: LoginScreen },
  { name: 'signup', component: SignUpScreen },
  { name: 'code', component: ConfirmCodeScreen },
  { name: 'settings', component: SettingsScreen },
  { name: 'chats', component: ChatsScreen },
  { name: 'chat', component: ChatScreen },
  { name: 'empty', component: EmptyStateScreen },
  { name: 'feedback', component: FeedbackScreen },
  { name: 'search', component: SearchScreen },
  { name: 'results', component: SearchResultsScreen },
  { name: 'filter', component: FilterScreen },
  { name: 'shop', component: ShopHomeScreen },
  { name: 'product', component: ProductScreen },
  { name: 'bag', component: BagScreen },
  { name: 'checkout', component: CheckoutScreen },
  { name: 'events', component: EventsScreen },
  { name: 'map', component: MapScreen },
  { name: 'mapDetail', component: MapDetailScreen },
];