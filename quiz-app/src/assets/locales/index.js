const loaders = import.meta.glob('./*.json', { import: 'default' });
const languages = Object.keys(loaders).map(path => ({
  path,
  tag: path.slice(2, -5).replaceAll('_', '-').toLowerCase(),
}));

export async function loadQuizLocale(preferred = 'en') {
  const tag = preferred.toLowerCase().replaceAll('_', '-');
  const language = languages.find(entry => entry.tag === tag)
    ?? languages.find(entry => entry.tag.split('-')[0] === tag.split('-')[0])
    ?? languages.find(entry => entry.tag === 'en');
  const [file] = await loaders[language.path]();
  return { file, lang: language.tag, dir: language.tag === 'fa' ? 'rtl' : 'ltr' };
}
