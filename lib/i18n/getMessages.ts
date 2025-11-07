import {Locale} from './config';

export async function getMessages(locale: Locale){
  switch(locale){
    case 'uk': return (await import('@/messages/uk.json')).default;
    case 'ru': return (await import('@/messages/ru.json')).default;
    case 'en': return (await import('@/messages/en.json')).default;
  }
}
