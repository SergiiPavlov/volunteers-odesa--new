import {isLocale, Locale} from '@/lib/i18n/config'

export default function PlacesPage({params}:{params:{locale:string}}){
  const l:Locale = (['uk','en','ru'] as const).includes(params.locale as any) ? params.locale as any : 'uk'
  return <div className="py-8"><h1 className="text-3xl font-bold mb-2">Places</h1><p>Заглушка розділу. Контент з CMS зʼявиться пізніше.</p></div>
}
