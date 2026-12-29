/* Who made each real photo and clip. The names are the files in media/. The same list, with what was changed, is in CREDITS.md.
   None of them shows the real projects, except the DollarCity store and the El Salvador border. They give context. */
window.CREDITS = (() => {
  const BYSA4 = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], BYSA3 = ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], BY3 = ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'],
    CC0 = ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'], PD = ['Public domain', ''], UN = ['Unsplash', 'https://unsplash.com/license'];
  const W = 'https://commons.wikimedia.org/wiki/File:', U = 'https://unsplash.com/photos/';
  const L = [
    /* file, author, license, source, what it shows, 1 when it is a clip */
    ['dive', 'VisitUSVI', BY3, W + 'Dive_into_the_United_States_Virgin_Islands.webm', 'Diving in the Virgin Islands', 1],
    ['party', 'Sdkb', BYSA4, W + 'Lindy_Hop_dancing_at_Mobtown_Ballroom,_October_2024.webm', 'People dancing in a ballroom in Baltimore', 1],
    ['dinner', 'Victorgrigas', BYSA3, W + 'Saganaki_at_the_Parthenon_Restaurant_in_Chicago.MOV.webm', 'Flaming cheese at a restaurant table in Chicago', 1],
    ['store', 'Pretend Walker', BY3, W + "Auckland_Costco_-_New_Zealand's_First_Costco.webm", 'A walk between the shelves of a store in Auckland', 1],
    ['border', 'Giov.c', PD, W + 'Telepass_A20_Buonfornello.webm', 'A car crosses a toll barrier in Italy', 1],
    ['ph-office', 'Alex Kotliarskyi', UN, U + 'people-doing-office-works-QBpZGqEMsKg', 'A big open office'],
    ['ph-form', 'Scott Graham', UN, U + 'man-writing-on-paper-OQMZwNd3ThU', 'Hands filling a paper form'],
    ['ph-pay', 'Clay Banks', UN, 'https://unsplash.com/@claybanks', 'Paying with a phone at a register'],
    ['ph-nfc', 'HualinXMN', BYSA4, W + 'NFC_Pay_terminal,_Alipay.jpg', 'A phone on a contactless terminal'],
    ['ph-watch', 'West Midlands Police', ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'], W + 'Day_126_-_West_Midlands_Police_-_CCTV_Operator_(8705128684).jpg', 'A camera operator, from behind'],
    ['ph-wall', 'Mark Yeomans', BYSA4, W + 'CCTV_control_room_monitor_wall.jpg', 'A control room with fifteen screens'],
    ['ph-cams', 'Lianhao Qu', UN, U + 'assorted-color-security-cameras-LfaN1gswV5c', 'A wall of security cameras in Toronto'],
    ['ph-dcstore', 'El Surquillano', CC0, W + 'Dollarcity_Mallplaza_Angamos.jpg', 'A real DollarCity store, in Mallplaza Angamos'],
    ['ph-stamps', 'Carl Steinbeisser', PD, W + 'Stempelkarussel.JPG', 'A stand of rubber stamps'],
    ['ph-border', 'Isaias master', PD, W + 'Frontera_Las_Chinamas.jpg', 'The bridge at the border of Las Chinamas, El Salvador'],
    ['ph-apps', 'William Hook', UN, 'https://unsplash.com/@williamtm', 'A phone with many apps'],
    ['../img/m1', 'Sebastian Pena Lambarri', UN, 'https://unsplash.com/@sebaspenalambarri', 'A diver next to a school of fish'],
    ['../img/m2', 'Pablo Heimplatz', UN, 'https://unsplash.com/@pabloheimplatz', 'Confetti over a crowd'],
    ['../img/m4', 'CHUTTERSNAP', UN, 'https://unsplash.com/@chuttersnap', 'A long dinner table with flowers'],
    ['ph-desk', 'Javier Quesada', CC0, W + 'Working_at_office_(Unsplash).jpg', 'A work desk'],
    ['ph-call', 'Alexander Andrews', UN, 'https://unsplash.com/@alex_andrews', 'An old telephone receiver']
  ];
  return Object.fromEntries(L.map(([k, by, [lic, url], src, what, clip]) => [k, { by, lic, url, src, what, clip: !!clip }]));
})();
