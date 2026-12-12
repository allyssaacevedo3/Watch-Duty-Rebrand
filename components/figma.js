/* Figma source for every component. Each entry is the Figma node the code was built from.
   To pull design changes: edit in Figma, then ask Claude to "sync components from Figma".
   It re-reads each node below and updates components.css / components.js / icons.js to match.
   See SYNC.md. */
window.WD_FIGMA = (function(){
  const FILE = 'l0LWoehNTdTctZRa6f1f2z';
  const url = id => `https://www.figma.com/design/${FILE}/Allyssa-Acevedo?node-id=${id.replace(':','-')}`;
  const nodes = {
    button:        ['9090:603',  'Button',                 'WD.button'],
    arrowIcon:     ['9090:560',  'Icon/Arrow Right',       'WD.button({arrow:true})'],
    tile:          ['9152:3629', 'Tile',                   'WD.tile'],
    shelterCard:   ['9235:2249', 'Shelter card (Component 2)', 'WD.shelterCard'],
    chip:          ['8948:9421', 'Chip',                   'WD.chip'],
    searchBar:     ['9221:2205', 'Search Bar',             'WD.searchBar'],
    groupedTable:  ['8823:1062', 'Grouped Table View',     'WD.groupedTable'],
    warningPopup:  ['9691:13144', 'Warning Popup',         'WD.warningPopup'],
    largeTitle:    ['8889:5993', 'Large Title Content',    'WD.largeTitle'],
    centeredBody:  ['8889:5994', 'Centered Body Content',  'WD.centeredBody'],
    title1:        ['8889:5995', 'Title 1 Content',        'WD.title1'],
    forecast:      ['8889:6376', 'Forecast',               'WD.forecast'],
    profileImage:  ['8941:9409', 'Profile Image',          'WD.profileImage'],
    labelContent:  ['8836:2579', 'Label+Content',          'WD.labelContent'],
    commentBox:    ['9166:4512', 'Comment box',            'WD.commentBox'],
    reactions:     ['9166:4278', 'Reactions (Component 1)','WD.reactions'],
    tabBar:        ['9100:667',  'Tab Bar V3',             "WD.tabBar({type:'community'})"],
    tabBarWatchman:['9100:760',  'Tab Bar Watchman V3',    "WD.tabBar({type:'watchman'})"],
    logos:         ['8721:2746', 'Logos',                  'WD.logo'],
    icons:         ['8721:2645', 'Icons (section)',        'WD.icon'],
    emergencyModal:['9486:6349',  'Emergency Modal',        'WD.emergencyModal'],
    sosIcon:       ['9555:2485',  'SOS_Icon',               'WD.sosIcon'],
    emergencyButton:['9555:2494', 'Emergency Button',       'WD.emergencyButton'],
    sentLocationCard:['9557:3162','Sent location card',     'WD.sentLocationCard'],
    commentInput:  ['9486:6384',  'Comment',                'WD.commentInput'],
    zoneLabel:     ['9696:1665',  'Zone Label',             'WD.zoneLabel'],
    yourLocation:  ['9696:1669',  'Your Location',          'WD.yourLocation'],
    modePill:      ['9696:1749',  'Mode Pill',              'WD.modePill'],
    routeAction:   ['9696:1754',  'Route Action',           'WD.routeAction'],
    routeCard:     ['9696:1744',  'Route Card',             'WD.routeCard'],
    escapeSection: ['9740:737',   '06 · Escape Route (section)', ''],
    contentSection:['8889:5996', 'Content, Alerts & Modals (section)', ''],
    buttonSection: ['9090:559',  'Buttons, Tiles & Cards (section)', ''],
  };
  const icons = {
    Flooding_Icon:'8706:6725', Flooding_NC:'8709:6741', Fire_Icon:'8711:7', Fire_NC:'8711:12',
    Tornado_Icon:'8711:18', Tornado_NC:'8711:24', Home_Icon:'8711:30', Home_NC:'8711:36',
    Map_Icon:'8711:45', Map_NC:'8711:54', Notification_Icon:'8711:63', Notification_NC:'8711:72',
    Announcements_Icon:'8711:80', Announcements_NC:'8711:89', Blizzard_Icon:'8711:115', Blizzard_NC:'8711:141',
    Volcano_Icon:'8711:147', Volcano_NC:'8711:153', SafetyShelter_Icon:'8711:159', SafetyShelter_NC:'8711:165',
    CWP_Icon:'8711:175', CWP_NC:'8711:185', Tsunami_Icon:'8711:189', Tsunami_NC:'8711:193',
    Filter_Icon:'8711:200', Filter_NC:'8711:206', Camera_NC:'8711:213', Settings_NC:'8711:218',
    Profile_NC:'8799:470', Hurricane_NC:'8826:1298', Hurricane_Icon:'8826:1314', Pencil_NC:'8836:2594',
    NavigationMap_Icon:'8871:4845', Weather:'8871:4922', Search:'9221:2187',
  };
  const C = {};
  for (const [k,[id,name,code]] of Object.entries(nodes)) C[k] = {id, name, code, url:url(id)};
  const I = {};
  for (const [k,id] of Object.entries(icons)) I[k] = {id, url:url(id)};
  return {file: FILE, page: '2:25', lastSynced: "2026-12-09", components: C, icons: I, url};
})();
