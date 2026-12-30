/* Who made each real photo and clip. They appear only inside the places of the Blockchain map. The same list, with what was changed, is in CREDITS.md. */
window.CREDITS = (() => {
  const BYSA4 = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], BYSA3 = ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], BY3 = ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'],
    UN = ['Unsplash', 'https://unsplash.com/license'];
  const W = 'https://commons.wikimedia.org/wiki/File:', U = 'https://unsplash.com/photos/';
  const L = [
    /* file, author, license, source, what it shows, 1 when it is a clip */
    ['media/dive', 'VisitUSVI', BY3, W + 'Dive_into_the_United_States_Virgin_Islands.webm', 'Diving in the Virgin Islands', 1],
    ['media/party', 'Sdkb', BYSA4, W + 'Lindy_Hop_dancing_at_Mobtown_Ballroom,_October_2024.webm', 'People dancing in a ballroom in Baltimore', 1],
    ['media/dinner', 'Victorgrigas', BYSA3, W + 'Saganaki_at_the_Parthenon_Restaurant_in_Chicago.MOV.webm', 'Flaming cheese at a restaurant table in Chicago', 1],
    ['img/m1', 'Sebastian Pena Lambarri', UN, 'https://unsplash.com/@sebaspenalambarri', 'A diver next to a school of fish'],
    ['img/m2', 'Pablo Heimplatz', UN, 'https://unsplash.com/@pabloheimplatz', 'Confetti over a crowd'],
    ['img/m4', 'CHUTTERSNAP', UN, 'https://unsplash.com/@chuttersnap', 'A long dinner table with flowers']
  ];
  return Object.fromEntries(L.map(([k, by, [lic, url], src, what, clip]) => [k, { by, lic, url, src, what, clip: !!clip }]));
})();
