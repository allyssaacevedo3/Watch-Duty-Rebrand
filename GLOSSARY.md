# Glossary

One name per part of the app. Use these in Figma, in code comments and in requests. The code name is what the part is called in `index.html`.

| Name | Code name | What it is | Not to be called |
| --- | --- | --- | --- |
| Emergency alert screen | `o1` | The first full-screen red warning | initial emergency popup |
| Emergency reminder | `#emodal` | The red card that slides up above the tab bar on shelter screens | emergency modal, pull-out modal |
| Shelter sheet | `.peek` | The panel under the shelter cards, with a handle to pull it up | warning tab, pull-up tab |
| Shelter carousel | `.car` | The swipeable row of shelter cards on the map | |
| Tab bar | `#tabbar` | The purple bar at the bottom: Map, Weather, Alerts, Profile | nav bar, navigation |
| Shelter flow | `SCREENS[...].flow = 'shelter'` | The journey for someone looking for shelter | seek shelter flow |
| Watchman | | A community member approved to post local updates | responder |
| Watchman flow | `SCREENS[...].flow = 'watchman'` | Signing up as a Watchman, then the Watchman screens | Watchman view |
| Watchman alert | `S.posts` | An update a Watchman posts, which others can comment on | post |
| SOS | `sosCount`, `sosSent`, `sosStatus`, `sosDone` | Sending your location to 911: countdown, location sent, help on the way, cancelled | |
| SOS bar | `.sosbar` | The hold-to-send red bar on the home map | |
| Warning zone | `ZONES`, `.zone`, `.zlabel` | The grey outlined area on the home map under the warning, labelled "Hurricane warning zone"; tap it to bring the warning back | |
| Your location | `YOU`, `.melocation` | The yellow "Your location" marker on the maps | |
| Escape route | `route`, `ROUTES`, `MODES`, `.rcard` | The safest route from your location to a shelter, opened by Get directions, for driving, biking or walking; Trini's goes around the warning zone | directions |
