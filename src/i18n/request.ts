import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({locale}) => {
  switch (locale) {
    case 'en':
      return {
        locale,
        messages: (await import('../../messages/en.json')).default
      };
    case 'fr':
      return {
        locale,
        messages: (await import('../../messages/fr.json')).default
      };
    default:
      return {
        locale: 'en',
        messages: (await import('../../messages/en.json')).default
      };
  }
});
