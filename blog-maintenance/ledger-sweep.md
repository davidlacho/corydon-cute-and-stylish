# Ledger backfill sweep

The business ledger was backfilled on 2026-09-21 by pattern-matching the
archive, which catches linked, bolded and address-tagged names but misses
businesses mentioned in plain prose. Each daily run reads ONE post from "Not yet
swept", adds any commercial businesses it names to
`blog-maintenance/business-ledger.json` (see Part 1, step 6 of
`AGENT-INSTRUCTIONS.md`), appends the filename to `pages` for businesses already
listed, and moves the filename to "Swept" with the date. Posts with no ledger
entries at all come first; the 30 posts the pattern pass already touched come
last because they are partly covered.

## Not yet swept (top-down)

- blog-winnipeg-best-new-food-spots.html
- blog-winnipeg-blue-bombers.html
- blog-winnipeg-bookstores-record-shops.html
- blog-winnipeg-chinatown-guide.html
- blog-winnipeg-craft-distilleries.html
- blog-winnipeg-cycling-routes.html
- blog-winnipeg-fall-colours.html
- blog-winnipeg-filipino-food-guide.html
- blog-winnipeg-folk-festival.html
- blog-winnipeg-food-trucks.html
- blog-winnipeg-free-things-to-do.html
- blog-winnipeg-fringe-festival-guide.html
- blog-winnipeg-general-strike.html
- blog-winnipeg-goldeyes.html
- blog-winnipeg-grocery-shopping-guide.html
- blog-winnipeg-guest-guide.html
- blog-winnipeg-indian-south-asian-food.html
- blog-winnipeg-jets.html
- blog-winnipeg-live-music-venues.html
- blog-winnipeg-middle-eastern-food-guide.html
- blog-winnipeg-murals.html
- blog-winnipeg-must-sees.html
- blog-winnipeg-north-end-history-food.html
- blog-winnipeg-perogies-ukrainian-food.html
- blog-winnipeg-pride.html
- blog-winnipeg-seasons-guide.html
- blog-winnipeg-shopping-districts.html
- blog-winnipeg-short-term-rental-compliance.html
- blog-winnipeg-snow-clearing-map.html
- blog-winnipeg-spring-river-thaw.html
- blog-winnipeg-st-vital-guide.html
- blog-winnipeg-three-city-halls.html
- blog-winnipeg-thrift-vintage-shopping.html
- blog-winnipeg-transit-basics-getting-downtown-from-corydon.html
- blog-winnipeg-transit-history.html
- blog-winnipeg-west-end-guide.html
- blog-winnipeg-wine-bars-guide.html
- blog-winnipeg-winter-activities.html
- blog-winter-driving-winnipeg.html
- blog-wolseley-neighbourhood-guide.html
- blog-work-remotely-near-corydon-airbnb.html
- blog-24-hour-winnipeg-budget.html
- blog-best-breakfast-brunch-near-corydon-airbnb.html
- blog-best-corydon-patios.html
- blog-best-places-nearby-winnipeg.html
- blog-corydon-guide.html
- blog-family-friendly-stops-near-corydon.html
- blog-farmers-market-near-corydon-airbnb.html
- blog-group-dining.html
- blog-grove-pub-near-corydon-airbnb.html
- blog-hargrave-st-market.html
- blog-indigenous-winnipeg.html
- blog-osborne-village-vs-corydon-evening-compared.html
- blog-restaurants.html
- blog-spacedoxa.html
- blog-sweet-tooth-crawl-corydon-desserts.html
- blog-thermea-spa-day-near-corydon-airbnb.html
- blog-winnipeg-bakeries-artisan-bread.html
- blog-winnipeg-breweries.html
- blog-winnipeg-brunch-breakfast.html
- blog-winnipeg-cocktail-bars-lounges.html
- blog-winnipeg-coffee.html
- blog-winnipeg-event-venues.html
- blog-winnipeg-farmers-markets-guide.html
- blog-winnipeg-ice-cream-gelato.html
- blog-winnipeg-osborne-village-guide.html
- blog-winnipeg-pizza-guide.html
- blog-winnipeg-ramen-japanese-guide.html
- blog-winnipeg-tours.html
- blog-winnipeg-vegan-restaurants.html
- blog-winnipeg-vietnamese-pho-guide.html

## Swept

- blog-winnipeg-art-gallery.html (2026-11-30, no new entries: the post names the Winnipeg Art Gallery and Qaumajuq, which are institutions, and refers to the gallery's cafe and gift shop without naming either, so there is nothing in ledger scope on it.)
- blog-winnipeg-airport-arrival-guide.html (2026-11-29, no new entries: the only commercial names on it are taxi, rideshare and national car-rental brands, which are outside ledger scope)
- blog-winnipeg-48-hour-itinerary.html (2026-11-28, one page appended, no new entries: The Forks Market was already in the ledger, so this filename went on its pages. Everything else the post names is out of ledger scope by the ledger's own convention: The Forks National Historic Site, Assiniboine Park, The Leaf and the Exchange District are parks and districts, and the Canadian Museum for Human Rights, Qaumajuq, the Winnipeg Art Gallery and the St. Boniface Cathedral are institutions. The post names no restaurant, cafe, bar or shop by name.)
- blog-wine-beer-spirits-near-corydon-airbnb.html (2026-11-27, three added: River & Osborne Liquor Mart at 469 River Ave, Grant Park Liquor Mart at 1120 Grant Ave and Grant Park Shopping Centre, which holds the second. The post names nothing else commercial; the rest is Manitoba liquor-retail rules and the liquormarts.ca pointer.)
- blog-wellington-crescent-walk-near-corydon-airbnb.html (2026-11-25, no commercial businesses named. The post is a free residential walk from Crescentwood north to Wellington Crescent; it names streets, the river, the pedestrian bridge and Assiniboine Park, and no restaurant, cafe, shop or operator anywhere on the page.)
- blog-vegetarian-vegan-eats-corydon.html (2026-11-24)
- blog-unique-airbnb-features.html (2026-11-23, no commercial businesses named. It is a hosting-philosophy post about features remembered from stays in other people's Airbnbs in Barcelona, Tokyo, Lisbon, Melbourne, Copenhagen and Mexico City; every reference is generic ("a nearby roaster", "a local beekeeper", "neighbourhood shops") and no restaurant, cafe, shop or operator is named anywhere on the page, in Winnipeg or abroad.)
- blog-travel-perspectives-hosting.html (2026-11-22, no commercial businesses named)
- blog-transportation.html (2026-11-21, six new entries and two pages appended. New: Club Regent Casino, Kildonan Place, Southdale Centre, Charleswood Centre, the Southpark Safeway on Pembina Highway and Vista Place on St. Mary's Road, all named as Park & Ride lots and all unverified, so dated 2026-01-01. Appended: Garden City Shopping Centre, which already had an entry. Winnipeg Trolley Company, the Fort Garry Hotel, Unicity Taxi and Uber were already listed with this filename on their pages. Winnipeg Transit, VIA Rail and Winnipeg Richardson International Airport are public bodies and out of ledger scope.)
- blog-things-to-do.html (2026-11-20, two pages appended, no new entries: Fun Mountain Water Slide Park and The Forks Market were already in the ledger, so this filename went on their pages. Everything else the post names is institutional and out of ledger scope by the convention the ledger already follows: the Canadian Museum for Human Rights, the Manitoba Museum, the Winnipeg Art Gallery and the Children's Museum are museums, The Forks National Historic Site, Assiniboine Park, the Leo Mol Sculpture Garden, the Exchange District and FortWhyte Alive are parks and districts, the Royal Canadian Mint is a crown corporation, and Canada Life Centre, Princess Auto Stadium and the Royal Manitoba Theatre Centre are venues, none of which the ledger lists. No business named on the page has closed or moved.)
- blog-the-forks.html (2026-11-19, one page appended and one entry added: The Forks Market was already in the ledger, so this filename went on its pages, and Johnston Terminal was added at last_verified 2026-01-01 since the post describes it as a building of restaurants and shops but was not re-verified this run. Nothing else on the page is a ledger category: the Forks Market Tower, the Oodena Celebration Circle and the riverwalk are site features, the Manitoba Children's Museum and the Canadian Museum for Human Rights are museums, the market vendors and riverside restaurants are described only in the abstract with none named, and the Hudson's Bay Company and North West Company appear as 18th-century fur-trade posts.)
- blog-the-forks-cmhr-day-plan.html (2026-11-19, one page appended: The Forks Market was already in the ledger, so this filename was added to its pages. Nothing else on the page is a ledger category: the Canadian Museum for Human Rights is a museum, and the post names no individual market tenant, restaurant or shop, only "indoor seating at the market".)
- blog-sunday-on-corydon-avenue.html (2026-11-19)
- blog-st-vital-park.html (2026-11-19, no ledger entries needed: the post names no commercial business. St. Vital Park is a City of Winnipeg regional park and everything the post names inside it is city-run or a monument: the Duck Pond Pavilion, the treetop lookout, the two toboggan slides, the boat launch and the totem pole. The page was refreshed on the same run, so its text was read in full.)
- blog-st-boniface-walking-guide.html (2026-11-18, no ledger entries needed: the post names no commercial business. Everything it names is an institution or infrastructure (the Esplanade Riel, St. Boniface Cathedral and its ruins, the cemetery and Louis Riel's grave, Provencher Boulevard, the Saint-Boniface Museum in the former Grey Nuns' convent). Its only trade reference is to "cafes, bakeries, and small shops" on Provencher in the abstract, with no business named, so nothing could be entered or appended.)
- blog-spa-shower-upgrade.html (2026-11-17, no ledger entries needed: the post is a hosting announcement about a shower panel being installed in the house, and it names no commercial business. No manufacturer or retailer is named for the panel, and its only outward references are to Canada Life Centre, Assiniboine Park, The Forks and "Corydon's restaurants" in the abstract, none of which takes an entry.)
- blog-smart-tv-every-bedroom.html (2026-11-16, no ledger entries needed: the post names no commercial business at all. It is a hosting-decision piece about putting a smart TV in each of the three bedrooms, and it names no restaurant, cafe, bar, shop or streaming service; its only references are to the house itself and to group sleeping arrangements. Nothing to append to an existing entry either.)
- blog-ruskin-row-residents.html (2026-11-15, no ledger entries needed: the post names no restaurant, cafe, bar, shop or other guest-facing commercial business. Its company names are all historical and defunct (Stovel Printing Company, Lake of the Woods Milling Company, Confederation Life Assurance, the British Elevator Company, Russell, Lang & Co.), and the two present-day firms it names, Design Shop Interior Design and Harris Builders, worked on a private renovation at 12 Ruskin Row and fall outside the ledger's scope. The Manitoba Historical Society and the Winnipeg Regional Real Estate Board are institutions. Per the playbook this page is left alone otherwise: it draws searches for individual Ruskin Row addresses and is not to be optimised.)
- blog-royal-aviation-museum-guide.html (2026-11-14, no ledger entries needed: the post names no commercial business. The Royal Aviation Museum of Western Canada is an institution and Winnipeg Richardson International Airport is infrastructure, so neither takes an entry; the post names no restaurant, cafe, bar or shop, and its only other references are to other pages on this site.)
- blog-river-walks.html (2026-11-13, no ledger entries needed: the post names no commercial business. It refers to The Forks, Assiniboine Park and St. Vital Park as places, not to The Forks Market or any tenant, so no filename was appended to an existing entry either. Flagged for the owner: the post is one of the oldest on the site and carries several house-style tells ("isn't just", "Whether you're", "offers something for everyone"), so it is a candidate for the Refresh queue.)
- blog-renting-a-bike-near-corydon-airbnb.html (2026-11-12, one commercial business named that the ledger lacked: Plain Bicycle, the non-profit bike shop whose main store trades as Bicycle Garden at 267 Sherbrook St, added with its three pages. The Forks Market, which houses its seasonal rental kiosk, and Winnipeg Transit were already covered or are not commercial.)
- blog-rainy-day-winnipeg-itinerary.html (2026-11-11, two commercial businesses named, both already in the ledger: The Forks Market and Hargrave St. Market, and this filename was appended to the pages list of each. The Canadian Museum for Human Rights and Qaumajuq are institutions, so neither takes a ledger entry.)
- blog-rainy-afternoon-on-corydon.html (2026-11-10, five businesses named, all already in the ledger: The Cheesemongers Fromagerie, Bar Italia, Passero Restaurant, Thom Bargen Coffee Roasters and Sugar + Salt Bakeshoppe; this filename was appended to each of their pages lists)
- blog-rainbow-stage.html (2026-11-09, no commercial business named; Rainbow Stage is a not-for-profit theatre in Kildonan Park and Winnipeg Jewish Theatre is a company, both institutions, and the post names no restaurant, cafe, bar or shop)
- blog-qaumajuq-wag-guide.html (2026-11-08, no commercial business named; it covers Qaumajuq and the Winnipeg Art Gallery, both institutions, and points onward to The Forks and the Exchange District as areas)
- blog-puerto-vallarta-stay.html (2026-11-07, no commercial business named; the post is about an Airbnb stay in Mexico and names no restaurant, cafe, bar or shop)
- blog-post-review-philosophy.html (2026-11-06, no commercial business named)
- blog-peanut-park.html (2026-11-05, no commercial business named)

(append: date - filename)

- 2026-11-04 - blog-osborne-village-corydon-evening-guide.html (a short evening-pacing guide to combining Osborne Village and Corydon. It names no commercial business anywhere in the text: the only proper nouns are the two neighbourhoods, Confusion Corner and Crescentwood. Nothing added to the ledger.)
- 2026-11-03 - blog-nestaweya-river-trail.html (a winter guide to the Nestaweya River Trail at The Forks. The only commercial business it names in prose is The Forks Market, which is already in the ledger; this filename was appended to its pages. Skate rental, the warming huts, the Trail Together programme and the Winter Park rinks are all run by The Forks itself, which is an institution rather than a ledger entry, and no individual vendor or restaurant is named.)
- 2026-11-02 - blog-mattress-pillow-protectors.html (a hosting post on waterproof mattress and pillow protectors. The only brands it names are two bedding manufacturers sold online, Jet's Home and Utopia Bedding, not local businesses a guest would visit, and nothing in the post can go stale through a closure or a move. It names no Winnipeg business and links to no external site. Nothing added to the ledger.)
- 2026-11-01 - blog-marseille-trip-gone-wrong.html (a hosting-lessons post about a bad Airbnb stay in Marseille in March 2024: check-in, maintenance, cleanliness and host communication. It names no commercial business at all, in Marseille or in Winnipeg; the only company mentioned is Airbnb itself, which is a booking platform rather than a local business the site recommends. Nothing added to the ledger.)
- 2026-10-31 - blog-little-italy-half-day-walking-loop.html (a there-and-back walking loop of Corydon Avenue between Osborne Street and Cambridge Street. It names eight commercial businesses, all with street addresses in the text: The Roost, Sushi Ya, Colosseo Ristorante Italiano, Thom Bargen Coffee Roasters, The Cheesemongers Fromagerie, Bar Italia, Passero Restaurant and Sugar + Salt Bakeshoppe. Every one already had a ledger entry from an earlier post, so nothing new was added; this filename was appended to the "pages" array of all eight so a future closure correction reaches this post too.)
- 2026-10-30 - blog-little-free-libraries.html (an explainer about the Little Free Library movement and the book boxes in Winnipeg front yards. It names the Little Free Library organisation and littlefreelibrary.org, a non-profit rather than a commercial business, and no restaurant, cafe, shop, bakery or operator anywhere in the text. Nothing to add to the ledger and no "pages" array to extend.)
- 2026-10-29 - blog-lisbon-2015.html (a hosting-philosophy essay about a 2015 apartment stay in Lisbon and what it taught us about furnishing the Winnipeg house. It names no commercial business at all, in Lisbon or in Winnipeg: no restaurant, cafe, bar, shop or operator, and no address. Nothing to add to the ledger and no "pages" array to extend.)
- 2026-10-28 - blog-late-night-bites-near-corydon.html (four commercial businesses named, all four already in the ledger: Santa Lucia Pizza at 905 Corydon Ave, Bar Italia at 737 Corydon Ave, The Roost at 651 Corydon Ave and Tim Hortons at 949 Corydon Ave. This filename was appended to the "pages" array of each, so a future closure or hours change gets corrected on this post too. Nothing new added.)
- 2026-10-27 - blog-human-rights-museum.html (no commercial businesses named. The post covers the Canadian Museum for Human Rights itself, its architect Antoine Predock, the Tower of Hope and the permanent galleries, plus The Forks as the site it sits on; museums, parks and public sites are institutions rather than ledger entries, and the post names no restaurant, cafe, shop or tour operator. Nothing to add.)
- 2026-10-26 - blog-hosting-best-practices.html (no commercial businesses named: the post is about the hosting practices themselves and the only places it mentions are Tokyo, Barcelona, Lisbon and Copenhagen as the cities where earlier stays happened, with no host, apartment, cafe or shop identified by name. Nothing to add.)
- 2026-10-25 - blog-gunns-bakery.html (one commercial business named, Gunn's Bakery at 247 Selkirk Ave, which was already in the ledger from two other posts; this filename was appended to its `pages`. The post names no other shop, cafe or supplier: the only other proper nouns are the Gunn family, the 2019 owner Jon Hochman and Selkirk Avenue itself. Nothing new was added.)
- 2026-10-24 - blog-grocery-runs-near-corydon-airbnb.html (six businesses named; three were already in the ledger from the Corydon guide and other posts, so this filename was appended to their `pages`: The Cheesemongers Fromagerie, Forgotten Flavours and Sugar + Salt Bakeshoppe. Three were missing and were added with `last_verified: "2026-01-01"` because this run did not verify them: 7-Eleven at 781 Corydon Ave, Safeway at 655 Osborne St in Osborne Village, and Fair Havens Pharmacy at 894 Corydon Ave. The post also states hours for Safeway and Fair Havens, which a later rotation should check.)
- 2026-10-22 - blog-fresh-decor-updates.html (no commercial businesses named: the post is about the home's own blankets, throw pillow covers and navy linens and names no restaurant, shop, cafe or supplier. No retailer or brand is identified anywhere on the page, so nothing was added to the ledger.)

- 2026-10-21 - blog-fortwhyte-alive-visitor-guide.html (no commercial businesses named: FortWhyte Alive is a non-profit nature centre, and the only other proper nouns on the page are its two entrance addresses on McCreary Road and McGillivray Boulevard and a Winnipeg Transit stop number. Nothing to add.)

- 2026-10-20 - blog-forgotten-flavours-wild-yeast-bakery-near-corydon-airbnb.html (names one commercial business, Forgotten Flavours at 858 Corydon Ave, already in the ledger; this filename was appended to its `pages`. The post also names Pennyloaf Bakery, but only as the previous occupant of the storefront Forgotten Flavours took over, which the page already states in the past tense. It was deliberately not added as an entry: a closed-status entry would invite a later run to "correct" an accurate historical mention.)

- 2026-10-19 - blog-filipino-billiards-winnipeg.html (no commercial businesses named: the post refers to Winnipeg pool halls and billiard lounges only in the generic, and its proper nouns are a local organiser, a Philippine player, a high school and a broadcaster. Nothing to add.)

- 2026-10-18 - blog-festival-du-voyageur.html (the Festival du Voyageur event post. It names no commercial business at all: Whittier Park, Fort Gibraltar, the international snow sculpture symposium and the festival office at 233 Provencher Boulevard are the festival's own sites and an institution, none of which the ledger tracks, and its food and drink are described only as the tents and the bars on site. Nothing to add. The post is current-style and carries its ticket prices correctly marked as 2026 figures.)
- 2026-10-17 - blog-family-activities.html (a broad family guide. Most of what it names is an institution or a public space (Assiniboine Park Zoo, the Children's Museum, FortWhyte Alive, the Manitoba Museum, the Royal Aviation Museum, The Forks, Kildonan Park, St. Vital Park, Rainbow Stage), which the ledger does not track. Three commercial entries came out of it: Fun Mountain Water Slide Park and The Rec Room, both added unverified at 2026-01-01, and The Forks Market, already listed, which gained this filename in its pages. Its dining section names no restaurant at all, only "family-friendly" in the generic. Noted for a future run: the post is written in the old template voice, with "something for everyone", "must-see" and a "Planning Your Family Visit" closing list, all barred by the current house style.)
- 2026-10-16 - blog-exchange-district.html (the general Exchange District neighbourhood guide. It names no commercial business: everything in it is a building, an institution or a public space (Union Tower, Old Market Square, the Royal Albert Arms building, the Grain Exchange Building, the Royal Manitoba Theatre Centre), and its dining and nightlife section is written entirely in the generic ("restaurants ranging from casual cafes to fine dining establishments") without naming a single place. Nothing to add to the ledger. Noted for a future run: this is one of the oldest posts on the site and it reads like it, with "vibrant" three times, "a testament", "more than just a collection of old buildings", a "Whether you're" closing paragraph and template headings ("Getting There", "Why the Exchange District Matters"), all barred by the current house style; rewriting it was outside this run's budget.)
- 2026-10-16 - blog-exchange-district-self-guided-tour.html (a short route post for walking the Exchange District. It names no commercial business at all: the only place named is Old Market Square, a public space, and the cafe and lunch stops are described generically as "one cafe break and one meal break" with no shop named. Nothing to add to the ledger. Noted for a future run: the post is thin, four one-paragraph sections with a generic "Route structure" heading, and its body uses the American spelling "cafes" alongside the accented "cafés"; it also promises east-west movement "across two or three parallel streets" without naming any of them, so it fails the specificity rule. Rewriting it was outside this run's budget.)
- 2026-10-15 - blog-espresso-machine-simplicity.html (a hosting post about the espresso machine in the kitchen and why guests wanted drip coffee instead. The only names in it are the CASABREWS CM5418 machine itself and the coffee gear beside it, which are products rather than places a guest visits, so nothing was added to the ledger. Noted for a future run: the post ends on an `<h2>Conclusion</h2>` heading and carries several bolded spec lead-ins that restate themselves, both barred by the house style; rewriting it was outside this run's budget.)
- 2026-10-14 - blog-el-taylor-crescentwood.html (a biography of Edmund Landor Taylor, K.C., whose name sits on an early Crescentwood land map near Ruskin Row. Everything it names is either a defunct Edwardian company (Great West Permanent Loan, Canada National Fire Insurance, Imperial Canadian Trust, Monarch Life Assurance, Royal Canadian Securities, Similkameen Fruit Land, Northern Investment), a historical law firm (Tupper, Phippen & Tupper), an institution (University of Manitoba, Wesley College, Victoria Public Hospital) or a private members' club named in the past tense (Manitoba Club, Adanac Club). No current commercial business is named, so nothing was added to the ledger. Noted for a future run: this post carries an `<h2>Sources</h2>` section and inline `[source]` markers, which the 2026-09-27 "sources belong in our notes" rule would normally strip; it was left alone because rewriting a ten-section history post is outside this run's budget.)
- 2026-10-13 - blog-day-trips-near-winnipeg-from-corydon.html (a short post on using Winnipeg as a base for day trips: Grand Beach and Winnipeg Beach for a beach day, unnamed prairie towns for a lunch-to-dinner window, and provincial and regional parks, plus a drive-planning note on Manitoba weather. It names no commercial business, only beaches, towns and parks in the generic, so nothing was added to the ledger.)
- 2026-10-12 - blog-date-night-on-corydon-avenue.html (names five Corydon Avenue businesses in its dinner-and-nightcap structure, all five already in the ledger, so this filename was appended to each of their `pages`: Bar Italia, Passero Restaurant, Colosseo Ristorante Italiano, Saperavi Georgian Cuisine and The Roost. Nothing was added; the ledger still holds 153 businesses.)
- 2026-10-12 - blog-crescentwood-liveable.html (names seven commercial businesses in its "Dining and Food Options" list. The Grove Pub & Restaurant and Bar Italia were already in the ledger, so this filename was appended to each of their `pages`. Five were missing and were added with no address, since the post states none, and the 2026-01-01 backfill date, since they were not verified this run: G G Gelati, G.J. Andrews, Slices, The Handsome Daughter and Mr. Calzone. The post also lists six pharmacy chains in a "Health and Safety Infrastructure" section, Rexall, Shoppers Drug Mart, Loblaw Pharmacy, Safeway Pharmacy, People's Pharmacy and The Medicine Shoppe, as a generic access claim with no location named for any of them; treated as out of ledger scope, the same judgment call this sweep has made before for generic amenity claims.)
- 2026-10-12 - blog-crescentwood-history.html (a history post on the Crescentwood neighbourhood's origins, developer C.H. Enderton, Wellington Crescent, and notable Ruskin Row residents including the demolished "Monster Mansion." It names no commercial business at all, only historical figures, their homes, and institutions (the Art Gallery of Winnipeg); nothing to add.)
- 2026-10-11 - blog-cozy-winter-warm-up-spots-near-corydon-airbnb.html (three warm-up stops on Corydon Avenue, all three already in the ledger, so this filename was appended to each of their `pages`: Thom Bargen Coffee Roasters (743 Corydon Ave), Saperavi Georgian Cuisine (709 Corydon Ave) and Sugar + Salt Bakeshoppe (897 Corydon Ave). Nothing was added; the post names no other business.)
- 2026-10-08 - blog-corydon-to-forks-bike-walk-guide.html (a short pacing guide for the Corydon-to-The-Forks route. It names no commercial business at all: the only destinations in the text are Osborne as a pause point and The Forks, which is an institution, and the one food reference is a generic "stop for coffee or water" with no shop named. Nothing added to the ledger and no `pages` appended.)
- 2026-10-06 - blog-corydon-cute-stylish-winnipeg-airbnb.html (the listing's own page. One commercial business named in prose, Gunn's Bakery, already in the ledger, so this filename was appended to its `pages`. Everything else it names is an institution or a destination: The Forks, the Canadian Museum for Human Rights, the Exchange District, the Winnipeg Art Gallery, Peanut Park, Assiniboine Park and The Leaf, St. Vital Park, Winnipeg Richardson International Airport, Festival du Voyageur, the Winnipeg Folk Festival, Rainbow Stage and the Fringe. Two venue names were out of date and were corrected while the post was open: Bell MTS Place to Canada Life Centre here and on blog-things-to-do.html, and IG Field to Princess Auto Stadium on blog-things-to-do.html.)
- 2026-10-05 - blog-corydon-confusion-corner-walking-guide.html (a route guide around Confusion Corner that names no commercial business at all: it describes Osborne Village as having "compact retail blocks, cafés, and bakeries" without naming one, and sends readers to our coffee guide and our ice cream and gelato guide for the actual stops. Nothing added to the ledger and no `pages` appended.)
- 2026-10-04 - blog-coffee-near-corydon-airbnb.html (coffee on Corydon Avenue; all five commercial businesses it names were already in the ledger, so this filename was appended to each of their `pages`: Thom Bargen Coffee Roasters (743 Corydon Ave), Forgotten Flavours (858 Corydon Ave), Sugar + Salt Bakeshoppe (897 Corydon Ave), Starbucks (946 Corydon Ave) and Tim Horton's (949 Corydon Ave). Nothing was added. Note for a later run: the ledger carries two entries for the same Tim Hortons at 949 Corydon Ave, "Tim Horton's" and "Tim Hortons (949 Corydon Ave)"; they should be merged, and this filename went on the first.)
- 2026-10-01 - blog-classic107-spring-break-winnipeg.html (two commercial entries added, Garden City Shopping Centre and St. Vital Centre, both with an empty address because the post states none, and both dated 2026-01-01 since they were not verified this run. Everything else the post names is an institution: Assiniboine Park Zoo, the Canadian Museum for Human Rights, the Children's Museum, the Manitoba Museum, the Royal Canadian Aviation Museum, the Living Prairie Museum, FortWhyte Alive, The Leaf, Glenwood and Robert A. Steen community centres, City of Winnipeg pools, the Winnipeg Public Library, Classic 107 and the Manitoba Chamber Orchestra.)
- 2026-09-30 - blog-christmas-winnipeg.html (swept in the same run that refreshed the post, so the sweep was done against the new text. The refreshed page names no commercial business in ledger scope: Red River Exhibition Park, Assiniboine Park Zoo, The Leaf, the Centennial Concert Hall, the John Hirsch Mainstage, Canada Life Centre and The Forks are institutions or venues, and Royal MTC, the Royal Winnipeg Ballet, the Winnipeg Jets and Winnipeg Transit are organisations rather than the restaurant/cafe/bar/shop category the ledger tracks. The pre-refresh version did name commercial businesses (Fairmont Winnipeg, Uptown Alley, The Rec Room, Vertical Adventures, Flying Squirrel, CF Polo Park, Kendricks Outdoor Adventures); all of that copy was cut in the refresh because it hung on 2025-26 dates, and none of those names was in the ledger, so nothing had to be removed from a `pages` array either.)
- 2026-09-29 - blog-budget-day-corydon-airbnb.html (a low-cost day on Corydon Avenue; four commercial businesses named with addresses. Sugar + Salt Bakeshoppe (897 Corydon Ave) and Santa Lucia Pizza (905 Corydon Ave) were already in the ledger, so this filename was appended to their pages. Tim Hortons (949 Corydon Ave) and Peking Chinese Food (840 Corydon Ave) were added with the 2026-01-01 backfill date since they were not verified this run. Enderton Park (Peanut Park) and the Little Free Libraries are out of ledger scope.)
- 2026-09-27 - blog-budapest-caving.html (a first-person travel story about a guided caving tour in Budapest; the one commercial business it names, Adventure Caving Bt., the tour operator, was added to the ledger with the backfill date since it was not verified this run. Palvolgyi Dripstone Cave is run by the Duna-Ipoly National Park and is out of ledger scope as an institution.)
- 2026-09-26 - blog-beat-the-heat-near-corydon-airbnb.html (hot-weather guide; the three commercial businesses it names, Thom Bargen Coffee Roasters, The Mighty Kiwi Juice Bar & Eatery and Sugar + Salt Bakeshoppe, were already in the ledger, so this filename was appended to each of their `pages`. The Leaf, Assiniboine Park and Enderton Park are institutions and out of scope.)
- 2026-09-25 - blog-bali-nyaman.html (a travel story about a stay at Nyaman Apartments in Canggu, Bali; the cafés and beach clubs it names in passing (Milk & Madu, Milu by Nook, Cafe Cinta, Baked, Finns Beach Club, Atlas Beach Club) were added to the ledger with the backfill date, no address stated in the post)
- 2026-09-24 - blog-assiniboine-park.html (an overview of Assiniboine Park, The Leaf, the zoo and the gardens; the only named places are the park's own attractions (Leo Mol Sculpture Garden, Lyric Theatre, the Pavilion, Journey to Churchill), which are institutions rather than commercial businesses, so nothing was added)
- 2026-09-23 - blog-assiniboine-park-zoo-leaf-guide.html (a short planning guide to Assiniboine Park, the zoo and The Leaf; it names no commercial business, only the park attractions themselves, which are run by the Assiniboine Park Conservancy and are out of ledger scope; nothing to add)
- 2026-09-22 - blog-airbnb-performance-statistics.html (hosting-metrics post; names no commercial businesses, only Airbnb the platform; nothing to add)
- 2026-09-22 - blog-airbnb-design-lessons.html (no commercial businesses named; nothing to add)
- 2026-09-21 - blog-winnipeg-steakhouses-bbq.html
