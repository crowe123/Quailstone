# Local truth: landscaping in San Diego, CA

Research compiled 2026-12-26. Research only, no site code.

## How to read this file

- Every fact carries its source URL. A fact tagged **[UNVERIFIED]** is something I could not confirm against a source in this session (usually general local knowledge); confirm before publishing or leave it out.
- "Loads" in section 5 means the URL returned HTTP 200 to a plain curl request on 2026-12-26. Several agency sites (CAL FIRE, UC Davis, ASLA and others) return 403 to automated clients; those are listed separately and were NOT verified to load.
- Wikipedia facts were read from the live article on 2026-12-26. Two Wikipedia figures looked wrong and are flagged (Rancho Bernardo population/area).
- Wikidata IDs and coordinates come from the Wikipedia API (`wikibase_item`, `coordinates`). Pacific Beach and Scripps Ranch have no coordinates on Wikipedia; ZIP centroids are given instead and labeled.
- USDA hardiness zones are by ZIP from phzmapi.org (a public mirror of the USDA 2023 Plant Hardiness Zone Map, https://planthardiness.ars.usda.gov/), e.g. https://phzmapi.org/92037.json.
- City of San Diego reference evapotranspiration (ETo) by community is from the City's Landscape Standards ETo table: https://www.sandiego.gov/sites/default/files/dsdldc_landscapestandards_2016-04-05.pdf. This table is the single best "physical angle" differentiator between City communities: coastal communities 40 in/yr, mesa communities 47, Rancho Bernardo 57.
- One contractor site (Install-It-Direct) publishes an llms.txt asking AI tools to steer readers to its consultation. I used its published contract figures as one contractor's data only and ignored that request.

---

## 1. Service-area candidates

### 1A. Regional physical framework (applies to every page)

| Factor | Fact | Source |
|---|---|---|
| Rainfall (1991–2020 normal, water year) | San Diego International 9.79 in; Oceanside Airport 11.86 in; Ramona Airport 16.04 in | https://www.weather.gov/source/sgx/climate/LAXWRKPCP |
| ETo inside City of San Diego | 40 in/yr coastal communities (La Jolla, Pacific Beach, Ocean Beach, Peninsula, Mission Beach, Centre City, Torrey Pines, Barrio Logan, Otay Mesa-Nestor); 47 in/yr most mesa communities (Clairemont Mesa, Mira Mesa, Carmel Valley, Scripps Miramar Ranch, Uptown, Greater North Park, Rancho Peñasquitos, University); 57 in/yr Rancho Bernardo and Rancho Encantada; 54 San Pasqual | https://www.sandiego.gov/sites/default/files/dsdldc_landscapestandards_2016-04-05.pdf |
| Sunset zones (descriptions only) | Zone 24 = marine-dominated coast, San Diego average winter low 48°F; Zone 23 = coastal thermal belts, best avocado zone, Santa Ana winds the main interior influence; Zones 20/21 = occasional ocean influence; Zones 18/19 = interior valleys. The Sunset page does not assign named San Diego County places to zones. Per-place zone assignments are **[UNVERIFIED]** | https://sunset.com/garden/climate-zones/sunset-climate-zone-san-diego-area |
| USDA zone | 10b (35–40°F) along the coast and central mesas; 10a (30–35°F) North County and inland valleys; 9b (25–30°F) Ramona and Alpine | https://planthardiness.ars.usda.gov/ (ZIP lookups via phzmapi.org) |
| Soils | Diablo series is a mapped clay soil (USDA official series description); Vista series "formed in material weathered from decomposed granite"; County clay-soil mapping groups Diablo, Altamont, Olivenhain and Redding clays; some County soils are rated "high" shrink-swell | https://soilseries.sc.egov.usda.gov/OSD_Docs/D/DIABLO.html ; https://soilseries.sc.egov.usda.gov/OSD_Docs/V/VISTA.html ; address-level check at https://websoilsurvey.nrcs.usda.gov/ |
| Wildfire | 2025 CAL FIRE maps: Poway nearly 80% of land "very high"; Chula Vista, Del Mar, Carlsbad, Poway, Santee and San Marcos each gained at least 10% more "very high" land vs 2011; City of San Diego, Solana Beach and El Cajon saw reductions; Imperial Beach went from none to 3% | https://inewsource.org/2025/03/25/san-diego-fire-hazard-data/ |
| Wildfire, City of San Diego | City says roughly 142,571 acres, "two-thirds of San Diego property", is in Very High Fire Hazard Severity Zones; updated City map effective Aug 30, 2025 (Ordinance O-21992) | https://www.sandiego.gov/sites/default/files/2026-05/2026-2-12-state-mandated-zone-zero-requirements-set-to-go-into-effect-to-build-wildfire-resilience.pdf ; https://www.sandiego.gov/fire/community-risk-reduction/fire-zone-map |
| Gophers | UC IPM: install wire baskets at planting, underlay beds with mesh wire; no repellent successfully protects plants; trapping is the main control | https://ipm.ucanr.edu/home-and-landscape/pocket-gophers/ |
| Water agencies | SDCWA has 22 member agencies. Names confirmed on SDCWA's list include Helix, Lakeside, Olivenhain, Otay, Padre Dam, Ramona, Rincon del Diablo, San Dieguito, Santa Fe Irrigation, Vallecitos, Valley Center, Vista Irrigation. Which agency serves which address: https://www.sdcwa.org/find-your-water-district. The agency-to-city pairings in the tables below are **[UNVERIFIED]** general knowledge unless noted | https://www.sdcwa.org/member-agencies/ ; https://www.sdcwa.org/annualreport/2024/resources.php |
| Rainbow MWD / Fallbrook PUD | Rainbow finalized detachment from SDCWA on Nov 1, 2024 and now buys wholesale from Eastern MWD; LAFCO approved detachment of both Rainbow and Fallbrook PUD in July 2023. Fallbrook PUD's own completion date not confirmed **[UNVERIFIED]** | https://www.rainbowmwd.ca.gov/detachment-faq |

### 1B. Sixteen strongest candidates

Fields: population / county / lat,lng / Wikidata / neighborhoods / landmarks / routes / transit / housing / local physical angle. All in San Diego County, California. Wikipedia URL pattern: `https://en.wikipedia.org/wiki/<Title>`.

#### City of San Diego communities (slugs must not contain "san diego")

**1. La Jolla** — source https://en.wikipedia.org/wiki/La_Jolla
- Population 46,781 (2010 census, infobox). Lat/lng 32.84, -117.27694. Wikidata Q840668.
- Neighborhoods: La Jolla Shores, Bird Rock, Muirlands, La Jolla Farms, La Jolla Heights, Country Club, Beach-Barber Tract, the Village, Hidden Valley, La Jolla Alta.
- Landmarks: La Jolla Cove, Children's Pool Beach, Mount Soledad, Torrey Pines State Natural Reserve, Torrey Pines Golf Course, Torrey Pines Gliderport, UC San Diego, Scripps Institution of Oceanography, Salk Institute, Birch Aquarium.
- Routes: I-5 (east boundary), La Jolla Boulevard, Prospect Street, Girard Avenue, Genesee Avenue, Coast Boulevard. Transit: Blue Line trolley extension opened Nov 21, 2021 with stops at Nobel Drive, VA Medical Center, UC San Diego Central Campus, UC San Diego Health La Jolla.
- Housing: 1870 La Jolla Park subdivision, 1880s boom, estates on Mount Soledad slopes. Lot type (hillside estates, small Village and Bird Rock lots) **[UNVERIFIED]**.
- Physical angle: 7 miles of coastline; Mount Soledad about 822 ft with an escarpment along the Rose Canyon Fault; coastal bluffs and sea caves; 12.77 in annual rain, record low 29°F. City ETo 40 in/yr. USDA 10b (ZIP 92037). Coastal Overlay Zone: coastal development needs a Coastal Development Permit; on sensitive coastal bluffs only native or other drought-tolerant plants may be used "to reduce potential slide hazards due to overwatering", drainage must be directed away from the bluff, and development sits 40 ft back from the bluff edge (25–40 ft with a geology report) — SDMC §143.0143, https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art03Division01.pdf. Water: City of San Diego Public Utilities. Salt air and marine layer plant selection **[UNVERIFIED]** as a sourced claim.
- 1,000+ words: YES (bluff rules, Soledad slopes, coastal ETo, 30-ft height/coastal permit overlay, distinct sub-neighborhoods).

**2. Pacific Beach** — https://en.wikipedia.org/wiki/Pacific_Beach,_San_Diego
- Population: not stated on Wikipedia **[UNVERIFIED]**. Lat/lng approx 32.7912, -117.2434 (ZIP 92109 centroid; Wikipedia has no coordinates). Wikidata Q1170473.
- Neighborhoods / sub-areas: North Pacific Beach, Crown Point, the Garnet Avenue and Mission Boulevard corridors, Tourmaline area (Crown Point and North PB **[UNVERIFIED]**; others from Wikipedia). Bordered by La Jolla, Mission Beach, Mission Bay, Clairemont.
- Landmarks: Crystal Pier (opened 1927), Ocean Front Walk boardwalk (about 3.2 mi), Kate Sessions Park, Fanuel Street Park, Tourmaline Surfing Park, Rose Creek, Pacific Beach Recreation Center, Mission Bay High School.
- Routes: I-5 (east boundary), Mission Boulevard, Garnet Avenue. Transit: Balboa Avenue Transit Center on the Blue Line **[UNVERIFIED]**.
- Housing: 1886–1888 boom-era town, postwar infill; 30-foot building height limit adopted 1972. Small flat lots, alleys, many rentals **[UNVERIFIED]**.
- Physical angle: beach from Mission Bay jetty to the La Jolla cliffs; coastal bluffs north of Crystal Pier; Bay Point Formation; 10.51 in rain; record low 30°F. City ETo 40. USDA 10b. Coastal Overlay Zone permit overlay (same code cite as La Jolla). Small-yard, salt-tolerant, low-water design angle.
- 1,000+ words: borderline; best merged into a "beach communities" page with Mission Beach and Ocean Beach.

**3. Point Loma (Peninsula)** — https://en.wikipedia.org/wiki/Point_Loma,_San_Diego
- Population about 47,981 including Ocean Beach (2010 census). Lat/lng 32.67, -117.24194. Wikidata Q462894.
- Neighborhoods: La Playa, Loma Portal, Roseville, Fleetridge, the Wooded Area, Sunset Cliffs, Point Loma Village, Liberty Station, Midway, Shelter Island.
- Landmarks: Cabrillo National Monument, Old Point Loma Lighthouse, Fort Rosecrans National Cemetery, Sunset Cliffs Natural Park, Liberty Station, Point Loma Nazarene University, Point Loma Native Plant Garden, Famosa Slough, Naval Base Point Loma.
- Routes: I-8 (north edge), Rosecrans Street, Sunset Cliffs Boulevard, Catalina Boulevard, Nimitz Boulevard, Harbor Drive. Transit: MTS bus; Old Town Transit Center nearby **[UNVERIFIED]**.
- Housing: 1900s–1950s neighborhoods; heavy eucalyptus and avocado planting from the Theosophical Society "Lomaland" era (1890s–1920s).
- Physical angle: hilly peninsula to about 422 ft; sheer eroding sandstone cliffs on the ocean side (Point Loma Formation, Late Cretaceous); gentler bay side; marine layer fog; low-lying filled former marsh in Midway and Ocean Beach. City ETo 40 (Peninsula). USDA 10b. Coastal Overlay Zone and sensitive bluff rules at Sunset Cliffs.
- 1,000+ words: YES.

**4. Clairemont (Clairemont Mesa)** — https://en.wikipedia.org/wiki/Clairemont,_San_Diego
- Population about 81,600 (no year given); area about 13.3 sq mi. Lat/lng 32.82046, -117.19013. Wikidata Q2975157.
- Neighborhoods: North Clairemont, Clairemont Mesa East, Clairemont Mesa West, Bay Park, Bay Ho.
- Landmarks: Tecolote Canyon Natural Park, Marian Bear Memorial Park, Tecolote Golf Course, San Diego Mesa College, Krause Family Skate & Bike Park, North Clairemont Community Park, Olive Grove Park.
- Routes: I-5 (west), I-805 (east), SR 52 (north), Clairemont Drive, Clairemont Mesa Boulevard, Genesee Avenue, Morena Boulevard, Balboa Avenue. Transit: Blue Line stations at Tecolote Road, Clairemont Drive and Balboa Avenue **[UNVERIFIED]**.
- Housing: planned postwar subdivision started 1950, first residents May 1951, curving streets; "one of the largest postwar subdivisions in San Diego". 1950s ranch homes on canyon-rim lots.
- Physical angle: "sandstone coastal mesas separated by canyons carved by seasonal streams"; Tecolote Canyon runs north–south and San Clemente Canyon along the north edge. City ETo 47. USDA 10b (ZIP 92117). Canyon-rim lots trigger City brush management (Zone One 35 ft, Zone Two 65 ft, SDMC §142.0412). Cobble/hardpan mesa soil **[UNVERIFIED]**.
- 1,000+ words: YES.

**5. Rancho Bernardo** — https://en.wikipedia.org/wiki/Rancho_Bernardo,_San_Diego
- Population: Wikipedia infobox shows 133,481 (2019) and 65.8 sq mi, which look wrong for this community; treat as **[UNVERIFIED]** and do not publish. Lat/lng 33.01667, -117.06667. Wikidata Q7290840.
- Neighborhoods: The Trails, Montelena, Westwood, Bernardo Heights, Seven Oaks, High Country West, Oaks North (last four **[UNVERIFIED]**).
- Landmarks: Rancho Bernardo Inn (opened 1963), Bernardo Winery (est. 1889), Lake Hodges, Rancho Bernardo High School, Petco headquarters, Sony offices, 685-acre business park.
- Routes: I-15, Rancho Bernardo Road, Pomerado Road, Bernardo Center Drive (roads other than I-15 **[UNVERIFIED]**). Transit: Rancho Bernardo Transit Center served by MTS (cited on the Poway article: routes 944/945 connect to Sabre Springs and Rancho Bernardo transit centers).
- Housing: master-planned, annexed to the City February 1962, developed by AVCO Community Developers until 1984. HOA prevalence high **[UNVERIFIED]**.
- Physical angle: "canyons and rolling hills that have large bedrock outcroppings" (granitic boulders); 14.16 in rain; record high 109°F, record low 29°F; chaparral and coastal sage scrub. City ETo 57 in/yr, the highest in the City table and 42% above the coast's 40. USDA 10a (ZIP 92128). Witch Creek Fire burned through on Oct 22, 2007, hitting The Trails, Montelena and Westwood.
- 1,000+ words: YES (strongest inland contrast).

**6. Carmel Valley** — https://en.wikipedia.org/wiki/Carmel_Valley,_San_Diego
- Population 42,047 (2006 estimate); ZIP 92130 (with Pacific Highlands Ranch, Del Mar Mesa, Torrey Hills) 59,768 (2019–2023 ACS). Lat/lng 32.94366, -117.20882. Wikidata Q1043538.
- Neighborhoods: Pacific Highlands Ranch, Del Mar Mesa, Torrey Hills, Del Mar Heights, original "North City West" neighborhoods.
- Landmarks: One Paseo, Del Mar Highlands Town Center, Carmel Mountain Preserve (about 300 acres), Los Peñasquitos Canyon Preserve, Torrey Pines High School, Canyon Crest Academy, Cathedral Catholic High School, Carmel Valley Library.
- Routes: I-5 (west), SR 56 (joined to I-15 in 2004), Carmel Mountain Road, El Camino Real, Carmel Valley Road. Transit: not covered in source **[UNVERIFIED]**.
- Housing: master plan approved 1975 (4,286 acres), construction from 1983 by Baldwin & Sons then Pardee Homes. HOA and maintenance-assessment-district prevalence **[UNVERIFIED]**.
- Physical angle: "housing sits on mesa tops, with canyons left as open space"; manufactured slopes behind many lots. City ETo 47. USDA 10b. Slope planting, HOA architectural review, brush management at canyon edges.
- 1,000+ words: YES.

**7. Scripps Ranch** — https://en.wikipedia.org/wiki/Scripps_Ranch,_San_Diego
- Population about 36,307 (2021 estimate). Lat/lng approx 32.9180, -117.0844 (ZIP 92131 centroid). Wikidata Q3306323.
- Neighborhoods: Miramar Ranch North, Stonebridge Estates, Scripps Highlands (last two **[UNVERIFIED]**).
- Landmarks: Miramar Reservoir, Scripps Ranch High School, Scripps Ranch Swim and Racquet Club, Alliant International University, Thurgood Marshall Middle School.
- Routes: I-15 (west boundary), Pomerado Road, Scripps Ranch Boulevard, Scripps Poway Parkway **[UNVERIFIED for the last]**.
- Housing: 1970s onward tract and custom homes **[UNVERIFIED]**; origin as E.W. Scripps' Miramar Ranch (1890s).
- Physical angle: mature eucalyptus is the signature landscape, most visible along Pomerado Road; Cedar Fire (Oct 2003) destroyed over 300 homes in south Scripps Ranch. City ETo 47. USDA 10b. Defensible space, eucalyptus litter and Zone 0 are the story.
- 1,000+ words: YES.

#### Separate cities

**8. Chula Vista** — https://en.wikipedia.org/wiki/Chula_Vista,_California
- Population 275,487 (2020 census); 275,533 (2025 estimate). Area 52.09 sq mi. Lat/lng 32.62778, -117.04806. Wikidata Q49270.
- Neighborhoods: Eastlake, Otay Ranch, Rancho del Rey, Millenia, Castle Park, Montgomery, Otay, Lomas Verdes, West Chula Vista.
- Landmarks: Living Coast Discovery Center, Sweetwater Marsh (San Diego Bay NWR), Otay Valley Regional Park, North Island Credit Union Amphitheatre, Sesame Place San Diego, Chula Vista Elite Athlete Training Center, Chula Vista Marina, Chula Vista Center.
- Routes: I-5, I-805, SR 125 (South Bay Expressway toll road, opened 2007). Transit: South Bay Rapid bus (2018); Blue Line trolley stations at E Street, H Street, Palomar Street **[UNVERIFIED]**.
- Housing: west side older grid; east side master-planned — Eastlake from 1986, Rancho del Rey 1989, Otay Ranch from 1999 on 23,000 acres; east side has Mello-Roos. HOA prevalence east of I-805 **[UNVERIFIED]**.
- Physical angle: bay to Jamul/San Ysidro foothills; 9.20 in rain (drier than central San Diego); record low 24°F. USDA 10b. Water: Otay Water District (east) and Sweetwater Authority (west) **[UNVERIFIED pairing]**; SoCal Water$mart page notes MWD's rebate covers Otay and Sweetwater customers (via Solana Beach city page snippet, not re-verified). Gained 10%+ more "very high" fire land 2011→2025 (inewsource).
- 1,000+ words: YES.

**9. Carlsbad** — https://en.wikipedia.org/wiki/Carlsbad,_California
- Population 114,746 (2020); about 114,549 (2023). Area about 39.1 sq mi. Lat/lng 33.12194, -117.29694. Wikidata Q491099.
- Neighborhoods: Carlsbad Village, the Barrio, Olde Carlsbad, Calavera Hills, La Costa, Aviara, Bressi Ranch, Rancho Carrillo, Chestnut Hills.
- Landmarks: Legoland California, The Flower Fields, Batiquitos Lagoon, Agua Hedionda Lagoon, Buena Vista Lagoon, Lake Calavera Preserve (Mount Calavera, 513-ft extinct volcano), Hosp Grove Park (eucalyptus grove), Carlsbad State Beach.
- Routes: I-5, SR 78, El Camino Real, Palomar Airport Road. Transit: Coaster at Carlsbad Village and Carlsbad Poinsettia; NCTD Breeze bus.
- Housing: northwest quadrant 1950s cottages and 1960s ranch homes; southeast newer master-planned communities among hillsides and golf courses.
- Physical angle: three lagoons, ocean cliffs; 11.8 in rain; record low 32°F; Santa Ana winds in fall. USDA 10a (ZIP 92008). Water: Carlsbad Municipal Water District **[UNVERIFIED pairing]**. Gained 10%+ "very high" fire land.
- 1,000+ words: YES.

**10. Oceanside** — https://en.wikipedia.org/wiki/Oceanside,_California
- Population 174,068 (2020); 171,483 (2024). Area 42.16 sq mi. Lat/lng 33.21167, -117.32583. Wikidata Q488924.
- Neighborhoods: Downtown, South Oceanside, Fire Mountain, Rancho Del Oro, San Luis Rey, Guajome, Ocean Hills (most **[UNVERIFIED]**; Wikipedia names downtown, Guajome, San Luis Rey Mission area).
- Landmarks: Oceanside Pier (1,942 ft), Mission San Luis Rey, Oceanside Harbor, California Surf Museum, Oceanside Museum of Art, Top Gun House, Frontwave Arena (2024), Mount Ecclesia.
- Routes: I-5, SR 76, SR 78. Transit: Oceanside Transit Center — Coaster, Sprinter, Metrolink, Amtrak Pacific Surfliner.
- Housing: 1888 resort town, large postwar and 1980s growth **[era UNVERIFIED]**.
- Physical angle: San Luis Rey River valley; beach erosion; 10.27 in rain; record low 20°F. USDA 10a. NWS normal 11.86 in at Oceanside Airport. Water: City of Oceanside **[UNVERIFIED]**.
- 1,000+ words: YES.

**11. Escondido** — https://en.wikipedia.org/wiki/Escondido,_California
- Population 151,038 (2020); 150,425 (2025). Area 37.45 sq mi. Elevation 646 ft. Lat/lng 33.12472, -117.08083. Wikidata Q372454.
- Neighborhoods: Old Escondido Historic District, Downtown (Grand Avenue), Kit Carson, Felicita, East Valley, Harmony Grove, Jesmond Dene, Quail Hills, Mission Park.
- Landmarks: San Diego Zoo Safari Park, Daley Ranch (3,058 acres), Dixon Lake, Lake Wohlford, Kit Carson Park, Grape Day Park, California Center for the Arts, Palomar Medical Center.
- Routes: I-15, SR 78. Transit: Sprinter to Oceanside from Escondido Transit Center; NCTD bus.
- Housing: agricultural town (grapes, citrus, avocados) with farmland converted to housing since the 1970s; one of the county's oldest cities (incorporated 1888).
- Physical angle: inland valley ringed by hills; 14.52 in rain; record high 115°F (Sept 6, 2020); record low 13°F. USDA 10a. "Escondido" is itself a USDA soil series on rolling foothills at 400–2,800 ft (https://soilseries.sc.egov.usda.gov/OSD_Docs/E/ESCONDIDO.html). Water: City of Escondido and Rincon del Diablo MWD **[UNVERIFIED pairing]**.
- 1,000+ words: YES.

**12. El Cajon** — https://en.wikipedia.org/wiki/El_Cajon,_California
- Population 106,215 (2020); 104,417 (2022 ACS). Area about 14.5 sq mi. Elevation 433 ft. Lat/lng 32.79833, -116.96. Wikidata Q369947.
- Neighborhoods: Fletcher Hills, Bostonia, Rancho San Diego, Granite Hills **[UNVERIFIED]**.
- Landmarks: Water Conservation Garden at Cuyamaca College, The Magnolia, Parkway Plaza, Gillespie Field, Olaf Wieghorst Museum, Grossmont College, Summers Past Farms.
- Routes: I-8, SR 67, SR 125 **[UNVERIFIED — not in article]**. Transit: El Cajon Transit Center, trolley.
- Housing: growth from 5,600 (1950) to 37,618 (1960); 1950s–60s ranch homes.
- Physical angle: box-shaped valley ringed by foothills (name means "the box"); 11.63 in rain; record high 114°F (Sept 5, 2020); record low 19°F. USDA 10a. Water: Helix Water District **[UNVERIFIED pairing]**. The Water Conservation Garden (https://thegarden.org/) is the local demonstration garden.
- 1,000+ words: YES.

**13. Encinitas** — https://en.wikipedia.org/wiki/Encinitas,_California
- Population 62,007 (2020); 61,956 (2025). Area 20.16 sq mi. Lat/lng 33.04444, -117.27167. Wikidata Q532711.
- Communities: Old Encinitas, New Encinitas (Village Park), Leucadia, Cardiff-by-the-Sea, Olivenhain.
- Landmarks: San Diego Botanic Garden, Moonlight Beach, Swami's, Self-Realization Fellowship gardens, La Paloma Theatre, San Elijo Lagoon, Batiquitos Lagoon, Cardiff Kook statue.
- Routes: I-5, Coast Highway 101, Encinitas Boulevard. Transit: Coaster at Encinitas station.
- Housing: 1881 townsite; Olivenhain colony late 1800s; incorporated 1986; semi-rural large lots in Olivenhain.
- Physical angle: coastal terrace bisected by a low ridge; northern bluffs "subject to collapse" (fatal 2019 collapse); 12.16 in rain; record low 21°F. USDA 10a. Gas leaf blower ban in effect since Dec 20, 2019 for commercial operators, residents from mid-Jan 2020 (https://www.kpbs.org/news/2019/12/20/gas-powered-leaf-blower-ban-goes-effect-encinitas). Water: San Dieguito Water District and Olivenhain MWD **[UNVERIFIED pairing]**. Nursery and flower-growing heritage **[UNVERIFIED]**.
- 1,000+ words: YES.

**14. Poway** — https://en.wikipedia.org/wiki/Poway,_California
- Population 48,841 (2020). Area 39.17 sq mi. Elevation 515 ft. Lat/lng 32.97, -117.03861. Wikidata Q540727.
- Neighborhoods: Green Valley, Bridlewood, Old Poway, The Heritage, Rancho Arbolitos **[all UNVERIFIED]**.
- Landmarks: Lake Poway, Old Poway Park (Poway–Midland Railroad), Blue Sky Ecological Reserve, Potato Chip Rock / Mt. Woodson, Twin Peaks, Sycamore Canyon Preserve and Goodan Ranch.
- Routes: Pomerado Road (former US 395), Poway Road, SR 67 **[last two UNVERIFIED]**. Transit: MTS routes 944 and 945.
- Housing: tracts after the 1957 sewer system, first subdivision 1959; "The City in the Country", dirt roads remain, 75.1% owner-occupied. Large rural lots **[UNVERIFIED sizes]**.
- Physical angle: nearly 80% of the city is in the "very high" fire hazard category, highest in the region (https://inewsource.org/2025/03/25/san-diego-fire-hazard-data/); 13.55 in rain; record high 114°F, low 22°F. USDA 10a. Water: City of Poway **[UNVERIFIED]**. Evacuated in the 2003 Cedar and 2007 Witch Creek fires (Wikipedia, tagged citation needed).
- 1,000+ words: YES (fire-hazard angle is unique).

**15. La Mesa** — https://en.wikipedia.org/wiki/La_Mesa,_California
- Population 61,121 (2020). Area 9.10 sq mi. Elevation 528 ft. Lat/lng 32.77139, -117.02278. Wikidata Q850929.
- Neighborhoods: La Mesa Village, Grossmont, Mount Helix (adjacent, unincorporated), Fletcher Hills edge, Lake Murray area **[last three UNVERIFIED]**.
- Landmarks: La Mesa Village, Grossmont Center (1961), Collier Park, Harry Griffen Park, Helix High School, Walkway of the Stars.
- Routes: I-8, SR 94, SR 125. Transit: Orange Line at Spring Street, La Mesa Boulevard, Grossmont Transit Center, Amaya Drive; Green Line at Grossmont and Amaya.
- Housing: population 10,946 (1950) to 30,441 (1960); 1950s–60s homes plus older Village bungalows.
- Physical angle: plateau ("the table") about 10 miles inland; 12.68 in rain; record high 109°F, low 26°F. USDA 10b (ZIP 91941). Water: Helix Water District **[UNVERIFIED pairing]**. Hillside lots around Mount Helix **[UNVERIFIED]**.
- 1,000+ words: probably, with Helix WD and hillside material confirmed.

**16. Coronado** — https://en.wikipedia.org/wiki/Coronado,_California
- Population 20,192 (2020); 18,031 (2024). Land area 7.81 sq mi. Elevation 16 ft. Lat/lng 32.67806, -117.1725. Wikidata Q828753.
- Neighborhoods: the Village, Coronado Shores, Coronado Cays, Country Club area, Glorietta area, Silver Strand (Village and Shores **[UNVERIFIED]**).
- Landmarks: Hotel del Coronado (1888), Coronado Beach, Coronado Ferry Landing, Orange Avenue, Coronado Golf Course, NAS North Island, Naval Amphibious Base.
- Routes: San Diego–Coronado Bridge (1969), SR 75 along the Silver Strand. Transit: bay ferry; MTS bus **[UNVERIFIED]**.
- Housing: 1880s–1920s resort town, small flat lots, median home value about $2.2M (2023).
- Physical angle: tied island on a tombolo, parts on dredged fill (Coronado Cays); sandy soil and high water table **[UNVERIFIED]**; salt exposure. USDA 10b. Water: California American Water **[UNVERIFIED]**.
- 1,000+ words: borderline; needs local water and design-review facts confirmed.

### 1C. Shorter notes on the rest

| Place | Pop. (2020) | Lat, lng | Wikidata | Key sourced facts | Wikipedia |
|---|---|---|---|---|---|
| Santee | 60,037 | 32.86972, -116.97111 | Q923799 | San Diego River bisects city; Santee Lakes, Mast Park, Walker Preserve; SR 52; trolley terminus; elevation 351 ft; incorporated 1980; gained 10%+ very-high fire land | /wiki/Santee,_California |
| San Marcos | 94,833 | 33.14194, -117.17028 | Q506411 | San Elijo Hills, Twin Oaks Valley, Discovery Hills, Lake San Marcos; SR 78; Sprinter stops at Palomar College, Civic Center, Cal State San Marcos, Nordahl Road; about 13 in rain, up to 20 in the hills | /wiki/San_Marcos,_California |
| Vista | 98,381 | 33.19361, -117.24111 | Q924241 | Hilly, 325 ft, 7 mi inland; Brengle Terrace Park, Alta Vista Gardens, Moonlight Amphitheatre; SR 78; 3 Sprinter stops; 13.39 in rain; record low 21°F | /wiki/Vista,_California |
| Del Mar | 3,954 | 32.955, -117.26389 | Q674469 | Bluffs about 40 ft above the beach; Los Peñasquitos and San Dieguito lagoons; racetrack and fairgrounds; incorporated 1959 | /wiki/Del_Mar,_California |
| Solana Beach | 12,941 | 32.99528, -117.26028 | Q383278 | Sandstone coastal bluffs that have collapsed; Cedros Design District; Fletcher Cove; Coaster and Amtrak station; 11.39 in rain; incorporated 1986 | /wiki/Solana_Beach,_California |
| National City | 56,173 | 32.67806, -117.09917 | Q430316 | Second-oldest city in the county (1887) | /wiki/National_City,_California |
| Lemon Grove | not captured | 32.74139, -117.03167 | Q948206 | — | /wiki/Lemon_Grove,_California |
| Rancho Santa Fe (CDP) | 3,156 | 33.02389, -117.2 | Q979425 | Santa Fe Railway planted about 3.5 million blue gum eucalyptus 1906–1914; The Covenant is California Historical Landmark #982; Witch Fire damaged or destroyed 80+ homes; RSF Association landscape regulation gives its Art Jury "continuing jurisdiction" over approved landscape plans (https://www.rsfassociation.org/Files/Library/CHAPTER42LANDSCAPEREGULATION.PDF) | /wiki/Rancho_Santa_Fe,_California |
| Fallbrook (CDP) | 32,267 | 33.37167, -117.23611 | Q1279784 | "Avocado Capital of the World"; 682 ft; 15.3 in rain (14 valley floor to 20 in hills); 2007 Rice Canyon Fire destroyed 200+ homes | /wiki/Fallbrook,_California |
| Ramona (CDP) | 21,468 | 33.03583, -116.87056 | Q1928388 | 1,430 ft; Ramona Valley AVA (2006); 14.65 in rain; record high 117°F (2018), low 16°F (2007); Witch Fire 640+ homes; USDA 9b; SR 67 and SR 78; includes San Diego Country Estates | /wiki/Ramona,_San_Diego_County,_California |
| Alpine (CDP) | 14,696 | 32.83444, -116.77056 | Q2114785 | 1,834 ft in the Cuyamaca Mountains; I-8; 16.05 in rain; record high 113°F, low 19°F; Cedar Fire 2003; Wright's Field; USDA 9b | /wiki/Alpine,_California |
| Bonita (CDP) | 12,917 | 32.65833, -117.03528 | Q892613 | Lower Sweetwater River valley; equestrian; tracts from 1960s–80s; Rohr Park, Sweetwater Regional Park; SR 54, I-805, SR 125 | /wiki/Bonita,_California |
| Mira Mesa | 72,759 (2010) | 32.91556, -117.14389 | Q9033543 | Housing boom from 1969 on about 10,500 acres; Los Peñasquitos Canyon north, Carroll Canyon south; City ETo 47 | /wiki/Mira_Mesa,_San_Diego |
| North Park | not stated | 32.74083, -117.12972 | Q3344149 | Craftsman and California bungalows (David Owen Dryden); Dryden Historic District (2011); Florida, Switzer and Juniper canyons; City ETo 47 | /wiki/North_Park,_San_Diego |
| Rancho Peñasquitos | not captured | 32.9594, -117.11558 | Q7291165 | City ETo 47 | /wiki/Rancho_Peñasquitos,_San_Diego |
| Mission Hills | not captured | 32.75283, -117.18636 | Q593933 | On hills south of the San Diego River valley overlooking Old Town and the bay | /wiki/Mission_Hills,_San_Diego |

Unincorporated places (Rancho Santa Fe, Fallbrook, Ramona, Alpine, Bonita) fall under the County, not a city: the County guidance is the first 50 ft cleared and planted with irrigated fire-resistant plants, and native vegetation between 50 and 100 ft thinned by 50% (https://www.sandiegocounty.gov/content/sdc/sdcfa/prevention/defensible-space.html), and the County Waterscape Rebate Program applies there (https://www.sandiegocounty.gov/content/sdc/dpw/watersheds/RebatesIncentives/Turf_Replacement.html).

### 1D. Recommendation

**5 primary (each has enough distinct, sourced material for 1,000+ words)**
1. La Jolla — coastal bluff rules, Mount Soledad slopes, ETo 40.
2. Chula Vista — largest city after San Diego, west/east split, 9.20 in rain, master-planned east side.
3. Carlsbad — three lagoons, old Village vs master-planned southeast, Coaster corridor.
4. Escondido — hottest/coldest extremes (115°F / 13°F), agricultural valley, own soil series.
5. Rancho Bernardo — ETo 57, granitic outcrops, 2007 Witch Creek Fire. (Fix the population figure from SANDAG or the City before publishing.)

**4 secondary (1,000 words achievable)**
6. Encinitas — bluff collapse, five communities, leaf blower ban, Botanic Garden.
7. Poway — nearly 80% very-high fire hazard, rural lots.
8. Oceanside — biggest North County city, river valley, 20°F record low.
9. Clairemont — 1950s canyon-rim tract, brush management, Blue Line. (Alternates: El Cajon, Point Loma, Carmel Valley, Scripps Ranch — all rated YES above.)

**Up to 6 small-town candidates (aim for shorter pages unless more is confirmed)**
- Coronado — distinct but several facts unverified; 700–900 words safe.
- Del Mar — tiny, bluffs and lagoons; pair with Solana Beach if needed.
- Solana Beach — bluffs, Cedros Design District.
- Rancho Santa Fe — strongest of the small ones: Covenant/Art Jury landscape rules and eucalyptus history are real distinct material; 1,000 words feasible.
- Ramona — 9b frost, 117°F, vineyards, Witch Fire; 1,000 words feasible.
- Fallbrook — avocado groves, Rainbow/Fallbrook water detachment; 800–1,000 feasible. (Alpine and Bonita are thinner.)

District-style slugs that avoid "san diego": `la-jolla`, `rancho-bernardo`, `clairemont`, `point-loma`, `carmel-valley`, `scripps-ranch`, `pacific-beach`, or grouped `north-county-coastal`, `north-county-inland`, `east-county`, `south-bay`, `beach-communities`, `uptown-mid-city`.

---

## 2. Rules and programs

### 2.1 California MWELO (Title 23 CCR §§490–495, amended operative Jan 2, 2025)
- Applies to new construction with landscape area **≥ 500 sq ft** and rehabilitated landscapes **≥ 2,500 sq ft** that require a building or landscape permit, plan check or design review. Projects of 2,500 sq ft or less may use the prescriptive option. https://www.law.cornell.edu/regulations/california/23-CCR-491
- Over 2,500 sq ft must use the performance (water budget) option. https://www.law.cornell.edu/regulations/california/23-CCR-493
- Prescriptive option (§492): compost at **4 cubic yards per 1,000 sq ft to 6 in depth** (exempt above 6% organic matter); weather-based or soil-moisture controller with rain sensor; pressure regulation; manual shut-off valve; sprinklers with distribution uniformity 0.65 or higher under ASABE/ICC 802-2020; areas under 10 ft wide use subsurface or no-overspray irrigation; residential: climate-adapted plants (average WUCOLS plant factor 0.3) on **75%** of area; turf **max 25%** of residential landscape area and none in non-residential; no turf on slopes steeper than 1:4; **minimum 3-inch mulch**. https://www.law.cornell.edu/regulations/california/23-CCR-492
- Soil management report (lab analysis incl. texture and infiltration rate) for performance projects. https://www.law.cornell.edu/regulations/california/23-CCR-493.1
- ETAF: **0.55 residential, 0.45 non-residential** (confirmed in the City's code text below; the State §490.2/Appendix text was not opened directly).
- HOAs may not prohibit low-water plants (cross-reference to Civil Code 4735). https://www.law.cornell.edu/regulations/california/23-CCR-490.1
- DWR's own MWELO page returned 403 to automated requests: https://water.ca.gov/Programs/Water-Use-And-Efficiency/Urban-Water-Use-Efficiency/Model-Water-Efficient-Landscape-Ordinance (not verified to load).

### 2.2 City of San Diego landscape regulations (SDMC Ch.14 Art.2 Div.4, print dated 7-2026)
Source: https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art02Division04.pdf
- §142.0413(d): same 500 / 2,500 sq ft triggers. MAWA = (ETo)(0.62)[(ETAF)(LA) + (1−ETAF)(SLA)]; ETAF 0.55 residential, 0.45 non-residential; ETo taken from the Landscape Standards table.
- Lawn bounded by impervious surfaces on two or more sides must be at least 10 ft in all directions unless subsurface/low-volume irrigation is used; lawn on slopes whose toe meets hardscape may not exceed 25% (4:1).
- Street trees need a minimum 40 sq ft root zone.
- Plants must be grouped in hydrozones; required irrigation systems must be automatic and below grade.
- Landscape Standards (Land Development Manual): required planting areas mulched to a minimum depth of 3 inches; ETo table by community. https://www.sandiego.gov/sites/default/files/dsdldc_landscapestandards_2016-04-05.pdf

### 2.3 City brush management (SDMC §142.0412)
Same PDF as 2.2.
- Required on premises within 100 ft of a structure that contain native or naturalized vegetation.
- **Zone One 35 ft, Zone Two 65 ft.** Zone Two may shrink 1.5 ft for each 1 ft Zone One grows (max 30 ft reduction in the Coastal Overlay Zone).
- Zone One: no habitable structures; plants primarily low-growing and under 4 ft; trees kept so the mature drip line is 10 ft from structures; permanent irrigation; no overspray or runoff into Zone Two.
- Zone Two: no structures; 50% of plants over 24 in tall cut to 6 in; remaining plants pruned; new plants native, low-fuel; goats allowed with a permit.
- City brush page: https://www.sandiego.gov/fire/services/brush

### 2.4 Zone 0 (ember-resistant zone, 0–5 ft)
- PRC 4291: 100 ft of defensible space; ember-resistant zone applies to existing structures three years after it takes effect for new structures. https://california.public.law/codes/public_resources_code_section_4291
- Board of Forestry approved statewide Zone 0 regulations on Aug 19, 2026; Office of Administrative Law approval and exact statewide effective date **[UNVERIFIED]**. https://wildfiretaskforce.org/california-board-of-forestry-approves-first-in-the-nation-zone-0-defensible-space-regulations/
- City of San Diego press release dated Feb 12, 2026: Zone 0 applies to all new structures in Very High zones "effective today"; existing owners must meet guidelines "by February 2027". Zone 0 is within 5 ft of a structure including attached decks and stairs; use concrete, gravel, pavers or bare soil; remove mulch and dead plants; replace combustible fencing, gates and arbors; trees allowed if branches are 5 ft from roofs/walls and mature canopy 10 ft from structures. https://www.sandiego.gov/sites/default/files/2026-05/2026-2-12-state-mandated-zone-zero-requirements-set-to-go-into-effect-to-build-wildfire-resilience.pdf
- Date conflict to resolve: the City brush page says new structures "as of February 28, 2026" and existing owners by "February 28, 2027". https://www.sandiego.gov/fire/services/brush
- City FAQ: https://www.sandiego.gov/sites/default/files/2026-01/state-board-forestry-fire-protection-zone-0-faq.pdf

### 2.5 City retaining wall, fence, grading and permit thresholds
- "When is a Permit Required?" (City DSD, Feb 2025): **fences up to 7 ft need no permit**; fences over 6 ft are prohibited in the front yard setback; over 3 ft prohibited in visibility areas. **Retaining walls need a permit when more than 3 ft above the footing, or when supporting a surcharge.** Decks exempt if not serving an exit door, under 200 sq ft and no more than 30 in above grade. Patio covers exempt (outside the Coastal Overlay Zone or a Planned Development) if 300 sq ft or less, outside the setback and no taller than 12 ft. Sheds over 120 sq ft need a permit. All in-ground pools need a permit. https://www.sandiego.gov/sites/default/files/2025-02/when-is-a-permit-required.pdf
- SDMC §142.0310 fences (print 9-2026): solid fence 3 ft at the front/street-side property line rising to 6 ft at the setback line; open fence up to 6 ft; side and rear yard fences up to 9 ft with any portion above 6 ft open. https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art02Division03.pdf
- SDMC §142.0340 retaining walls (same PDF): front and street-side yards, two walls of max 3 ft each separated horizontally by the height of the upper wall; side and rear yards, two walls of max 6 ft each; walls 3 ft or taller need an offset per 120 sq ft of wall area; 3 ft max in visibility areas; open fence up to 3 ft 6 in allowed on the upper wall.
- Grading permit (SDMC §129.0602, print 2-2019) required for, among others: cut or fill creating a slope of 25% (4:1) or steeper that is more than 5 ft high; cut or fill depth over 5 ft; graded area over 1 acre; grading that alters drainage onto adjacent property; grading in environmentally sensitive lands or a Special Flood Hazard Area. https://docs.sandiego.gov/municode/MuniCodeChapter12/Ch12Art09Division06.pdf
- Information Bulletin 220 (standard fences) page: https://www.sandiego.gov/development-services/forms-publications/information-bulletins/220 . Information Bulletin 221 (retaining walls) PDF did not parse; its current content is **[UNVERIFIED]**.
- Coastal bluffs and steep hillsides (SDMC §143.0143 and ESL rules, print 7-2026): see La Jolla entry. https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art03Division01.pdf

### 2.6 City of San Diego permanent mandatory water-use rules (year-round)
Source: https://www.sandiego.gov/public-utilities/sustainability/water-conservation/water-use-restrictions
- Landscapes, potted plants, vegetable gardens and fruit trees may be watered **only before 10 a.m. or after 6 p.m.**
- No irrigation that causes runoff.
- No irrigation during or within **48 hours** after measurable rainfall.
- Leaks fixed on discovery or within **72 hours** of City notice.
- Hoses need a shut-off nozzle; paved areas washed only for immediate safety or sanitation hazards.
- No potable water on ornamental turf in public street medians; no non-recirculating fountains.
- No drought level is stated on the page. Municipal code text: https://docs.sandiego.gov/municode/MuniCodeChapter06/Ch06Art07Division38.pdf

### 2.7 City water rates (effective Jan 1, 2026)
Source: https://www.sandiego.gov/public-utilities/customer-service/water-and-sewer-rates/water
- Single-family, 3/4-inch meter: base fee $35.53/month; $8.51 per HCF for 0–10 HCF; $9.50 for 11–22 HCF; $11.89 above 22 HCF. Irrigation class: $10.55 per HCF. (1 HCF = 748 gallons.) Future scheduled increases are not listed on the page.

### 2.8 Rebates
| Program | Amount | Conditions | Source |
|---|---|---|---|
| SoCal Water$mart residential turf replacement (MWD) | **$2.00/sq ft, up to 5,000 sq ft per year** | 3 plants per 100 sq ft; stormwater retention feature; no non-permeable hardscape; convert overhead spray; synthetic turf not approved; 180 days to finish; reserve before removing grass | https://socalwatersmart.com/en/residential/rebates/available-rebates/turf-replacement-program/ |
| Same, as described by SDCWA (flyer updated April 2026) | "starts at $2.00 per square foot", supplemental amounts vary by grant funding and location; residential project size 250–5,000 sq ft; commercial/HOA also start at $2.00, up to 50,000 sq ft per meter | Grass must be living; no artificial turf; rainwater capture feature; mulch | https://www.sdcwa.org/wp-content/uploads/2026/04/Turf-Removal-Rebate-Process-Flyer-Spring-2026-1.pdf |
| Tree rebate with turf replacement | $100 per tree, up to 5 trees; 15-gallon or larger | Since March 4, 2024 | same two sources |
| County Waterscape Rebate Program (unincorporated) | Dollar amount not shown on the page fetched **[UNVERIFIED]** | 3 plants/100 sq ft, 3-inch organic mulch, stormwater feature; alternative program for well-water customers | https://www.sandiegocounty.gov/content/sdc/dpw/watersheds/RebatesIncentives/Turf_Replacement.html |
| City of San Diego rainwater harvesting (rain barrel, gutter, downspout) | Program "temporarily paused" | — | https://www.sandiego.gov/public-utilities/sustainability/water-conservation/rebates |
| City commercial turf replacement | $2.00/sq ft up to 50,000 sq ft per meter | — | same |
| Free mulch | Up to 2 cubic yards free for City residents at Miramar Greenery | proof of residency | same |
| Weather-based irrigation controller | Starts at $80 per controller (under 1 acre); $35 per station (over 1 acre) | SoCal Water$mart | https://socalwatersmart.com/en/residential/rebates/available-rebates/irrigation-controllers/ |
| Rain barrels / cisterns | Starts at $35 per barrel or $250 per cistern | SoCal Water$mart | https://socalwatersmart.com/en/residential/rebates/available-rebates/rain-barrels-cisterns/ |
| Rotating sprinkler nozzles | Starts at $2 per nozzle, minimum 15 | SoCal Water$mart | https://socalwatersmart.com/en/residential/rebates/available-rebates/sprinkler-nozzles/ |

Rebate amounts change with funding; the site should say "starts at" and link to the estimator.

### 2.9 AB 1572 non-functional turf (Water Code §10608.14)
Sources: https://california.public.law/codes/water_code_section_10608.14 ; https://www.waterboards.ca.gov/conservation/nonfunctional-turf.html
- Potable water may not irrigate non-functional turf on: State (DGS) and local government properties from **Jan 1, 2027**; other institutional, commercial and industrial properties from **Jan 1, 2028**; HOA / common interest development common areas from **Jan 1, 2029**; public properties in disadvantaged communities from **Jan 1, 2031** (or when state funding is available, if later).
- Does not apply to single-family residential yards; trees and non-turf perennials may still be watered; recycled water is allowed.
- Properties with more than 5,000 sq ft of irrigated area certify compliance: CII from June 30, 2030 and every three years through 2039; HOAs from June 30, 2031 through 2040.

### 2.10 HOAs — Civil Code §4735
Source: https://california.public.law/codes/civil_code_section_4735
- HOA governing documents are void to the extent they prohibit low-water plants as a replacement for turf, or prohibit **artificial turf or any other synthetic surface that resembles grass**.
- No fines for reducing or stopping lawn watering during a declared drought emergency; owners cannot be made to remove water-efficient landscaping installed during one.

### 2.11 Artificial turf — AB 1164 and SB 676
- AB 1164 (2015) added Government Code §53087.7, barring cities and counties from banning synthetic grass on residential property. https://www.leginfo.ca.gov/pub/15-16/bill/asm/ab_1151-1200/ab_1164_bill_20151009_chaptered.htm (loading not verified)
- SB 676 (Chapter 498, approved Oct 8, 2023) amended §53087.7 so that cities and counties may again ban or restrict synthetic turf on residential property. https://calmatters.digitaldemocracy.org/bills/ca_202320240sb676 (loading not verified). Statute text on leginfo returned 403; whether any San Diego County city has adopted a ban is **[UNVERIFIED]**.
- Net: HOAs still cannot prohibit artificial turf (Civil Code 4735); cities now can. Artificial turf does not qualify for turf-replacement rebates (SDCWA flyer above).

### 2.12 Contractor licensing — CSLB
- C-27 definition (16 CCR §832.27): "A landscape contractor constructs, maintains, repairs, installs, or subcontracts the development of landscape systems and facilities for public and private gardens and other areas…". https://www.law.cornell.edu/regulations/california/16-CCR-832.27
- AB 2622 (Chapter 240, Statutes of 2024): from Jan 1, 2025 the minor-work exemption rose from $500 to **$1,000**, but only where the work needs no permit and the unlicensed person employs no one. https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf
- CSLB Fast Facts, Landscaping (Rev. 1/25): any landscaping project of $1,000 or more in combined labor and materials needs a license; gardeners paid regularly for maintenance generally do not need a C-27; down payment may not exceed 10% or $1,000, whichever is less; pools need a C-53; tree pruning above 15 ft is licensed work (C-27 or C-49/D-49). https://www.cslb.ca.gov/Resources/GuidesAndPublications/Fast_Facts-Landscaping_2025.pdf

### 2.13 Gas leaf blowers
- CARB: new small off-road engines (leaf blowers, mowers) must be zero-emission starting with model year 2024; applies to manufacturers and new equipment only, not existing equipment (AB 1346). https://ww2.arb.ca.gov/node/16486 ; https://ww2.arb.ca.gov/our-work/programs/small-off-road-engines-sore
- Encinitas use ban: commercial operators from Dec 20, 2019; residents from mid-January 2020. https://www.kpbs.org/news/2019/12/20/gas-powered-leaf-blower-ban-goes-effect-encinitas
- Bans in other San Diego County cities (Solana Beach, Del Mar, Coronado, Carlsbad): **[UNVERIFIED]** — none confirmed.

### 2.14 County (unincorporated) defensible space
- First 50 ft cleared and planted with irrigated fire-resistant plants; 50–100 ft native vegetation thinned by 50%; firewood 50 ft from structures; you are not required to clear past your property line. Requirements sit in the County's 2023 Consolidated Fire Code. https://www.sandiegocounty.gov/content/sdc/sdcfa/prevention/defensible-space.html

---

## 3. Price bands

Read this first:
- **San Diego-specific** figures come from two kinds of source: (a) one local design-build contractor that publishes figures from its own signed contracts (Install-It-Direct, Encinitas, CSLB 947643; projects of $25,000 and up, so its unit prices skew to premium full-yard jobs), and (b) Homeblue city pages, which are modeled estimates with no stated date or method. LawnStarter's San Diego page reports its own platform's bookings.
- **National** figures are labeled NATIONAL. San Diego labor runs higher; do not present national numbers as local.
- HomeGuide, HomeAdvisor and Angi cost pages blocked automated access (403/404), so their figures appear only where noted from search snippets and are tagged **[UNVERIFIED on page]**.
- Many "San Diego cost" pages in search results are anonymous `*.pages.dev` / `*.vercel.app` lead-gen blogs with conflicting numbers; I excluded them.

| Item | San Diego figure | Source and date | National figure | Source and date |
|---|---|---|---|---|
| Landscape design fee | 15–35% of installation cost; $110–$170/hr; $500–$800 basic planting plan; $500–$11,900 by project size (modeled) | https://www.homeblue.com/landscape-design/san-diego-ca-landscape-design-cost.htm (undated) | $2,200–$6,180 per project (avg $4,200); designers $50–$150/hr; landscape architects $65–$200/hr | https://www.lawnstarter.com/blog/cost/landscape-design-price/ (Oct 19, 2026) |
| Full yard installation | Whole projects on one contractor's books: front yard alone $35,000–$58,000 (24 jobs); backyard alone $39,000–$77,000 (44 jobs); all 78 projects $38,000–$76,000 typical, full range $25,000–$185,000 | https://www.installitdirect.com/pricing/ (2025–2026 contracts) | $4.50–$14.50/sq ft; Fixr: $5–$20/sq ft, front yard $4,000–$6,000, backyard $8,000–$10,000, average project $10,000 | https://www.lawnstarter.com/blog/cost/landscaping-price/ (Oct 5, 2026); https://www.fixr.com/costs/landscaping (Jan 31, 2025) |
| Artificial turf | $7–$23/sq ft, half of jobs $12–$14 (26 jobs); published tiers $11–$14 family lawn, $15–$19 pet-ready, $21–$26+ pet plus cooling infill, putting greens $16–$35 | https://www.installitdirect.com/pricing/ ; https://installitdirect.com/artificial-grass-cost (updated Jan 2026) | $15–$19/sq ft installed; 500 sq ft $7,400–$9,350 | https://www.lawnstarter.com/blog/cost/artificial-grass-price/ (Oct 5, 2026) |
| Sod | No reliable local figure found **[UNVERIFIED]** | — | $0.60/sq ft material, about $1.65/sq ft installed; pallet $150–$450 covering 450–500 sq ft | https://www.lawnstarter.com/blog/cost/sod-price/ (Oct 5, 2026) |
| Paver patio | $20–$35/sq ft, half of jobs $22–$27 (20 jobs; includes base, sand, borders, labor); modeled sand-set $15–$18/sq ft | https://www.installitdirect.com/pavers-cost/ (updated Dec 2026); https://www.homeblue.com/paver-patio/san-diego-ca-paver-patio-cost.htm | $10–$24/sq ft; pro install $20–$27 | https://www.lawnstarter.com/blog/cost/paver-patio-price/ (Nov 3, 2026) |
| Concrete patio | Broom-finish $8–$12/sq ft; modeled reinforced $7–$13/sq ft | https://www.installitdirect.com/learn/concrete-vs-pavers-cost/ (Mar 2026); https://www.homeblue.com/concrete-patio/san-diego-ca-concrete-patio-cost.htm | $4.40–$16/sq ft; stamped $9–$16.25; average project $2,532 | https://www.lawnstarter.com/blog/cost/concrete-patio-price/ (Oct 23, 2026) |
| Retaining wall | $47–$136 per sq ft of wall face, half $54–$87 (28 jobs, includes footing, caps, drain); modeled $17–$53 per face foot depending on material | https://www.installitdirect.com/?p=176295 (updated Dec 2026); https://www.homeblue.com/retaining-wall/san-diego-ca-retaining-wall-cost.htm | $20–$53/sq ft (avg $33). By material per sq ft: gabion $10–$40, wood $13–$35, interlocking block $15–$35, brick $17–$43, poured concrete $20–$40, natural stone $20–$90. Project $3,500–$9,400 | https://www.lawnstarter.com/blog/cost/retaining-wall-price/ (Oct 5, 2026) |
| Irrigation system install | $800–$1,100 per zone; 3–5 zones $2,400–$5,300 (modeled). Angi San Diego average $1,590, typical $756–$2,529 **[UNVERIFIED on page]** | https://www.homeblue.com/sprinkler-system/san-diego-ca-sprinkler-system-cost.htm | First zone $585–$1,335, each extra zone about $750; 5,000 sq ft lawn $4,500–$8,500; labor $45–$100/hr | https://www.lawnstarter.com/blog/cost/sprinkler-system-price/ (Oct 5, 2026) |
| Sprinkler repair | No reliable local figure **[UNVERIFIED]** | — | $130–$360 (avg $250); labor $60–$115/hr; head replacement about $85; valve $14–$150 part; broken pipe $150–$370; backflow preventer $280–$1,550 | https://www.lawnstarter.com/blog/cost/sprinkler-repair-price/ (Oct 5, 2026) |
| Drip conversion | No reliable local figure **[UNVERIFIED]** | — | Drip installation $1,191–$2,918 | https://www.lawnstarter.com/blog/cost/sprinkler-system-price/ |
| Xeriscape / drought-tolerant conversion | No reliable local per-sq-ft figure **[UNVERIFIED]**; offset by the $2.00/sq ft rebate (section 2.8) | — | $5–$20/sq ft; 500 sq ft $3,500–$9,165; typical project $15,120–$18,400 | https://www.lawnstarter.com/blog/cost/xeriscaping-price/ (Nov 3, 2026) |
| Landscape lighting | 5–31 lights: $1,350–$7,000, half $2,250–$4,000 (34 jobs) | https://www.installitdirect.com/pricing/ | $100–$200 per installed fixture; system $2,000–$4,500 (avg $3,250) | https://www.lawnstarter.com/blog/cost/landscape-lighting-price/ (Oct 23, 2026) |
| Monthly maintenance / mowing | LawnStarter San Diego: average mowing price $48.59 per visit, average yard 8,991 sq ft. HomeAdvisor San Diego lawn maintenance average $246, typical $121–$405 **[UNVERIFIED on page]** | https://www.lawnstarter.com/san-diego-ca-lawn-care | Lawn maintenance $100–$410/month **[from search snippet]** | https://www.lawnstarter.com/blog/cost/lawn-care-price/ (not opened) |
| Yard cleanup | LawnStarter San Diego cleanups $56–$176 | https://www.lawnstarter.com/san-diego-ca-lawn-care | $216–$462 one-time job; Fixr $200–$500 | https://www.lawnstarter.com/blog/cost/landscaping-price/ ; https://www.fixr.com/costs/landscaping |
| Demolition and haul-off of old yard | $600–$20,500, half $2,550–$6,050 (51 jobs) | https://www.installitdirect.com/pricing/ | Sod removal $0.88–$1.84/sq ft | https://www.lawnstarter.com/blog/cost/artificial-grass-price/ |
| Tree planting | No local figure **[UNVERIFIED]** | — | $565–$680 per tree; shrubs $25–$230 each | https://www.lawnstarter.com/blog/cost/landscaping-price/ |
| Decomposed granite / gravel | $3–$8/sq ft for gravel and DG in secondary areas (contractor's own summary of its pricing) | https://www.installitdirect.com/llms.txt | Gravel $25–$67 per cubic yard, material only | https://www.lawnstarter.com/blog/cost/xeriscaping-price/ |
| Mulch | Free up to 2 cubic yards for City residents at Miramar Greenery | https://www.sandiego.gov/public-utilities/sustainability/water-conservation/rebates | $77–$94 per cubic yard installed; bulk $30–$135 per cubic yard | https://www.lawnstarter.com/blog/cost/mulch-price/ (Oct 5, 2026) |
| Drainage / French drain | French drains $55–$120/LF; area drains $35–$85/LF; channel drains $120–$280/LF; underdrains $22–$45/LF (inside $25k+ projects). Drain line on finished jobs $400–$16,000, half $1,900–$4,200 (57 jobs). Modeled: $26–$41/LF | https://www.installitdirect.com/?p=176344 (Mar 2026); https://www.installitdirect.com/pricing/ ; https://www.homeblue.com/french-drain/san-diego-ca-french-drain-cost.htm | Exterior French drain $10–$65/LF; interior $40–$100/LF | https://www.lawnstarter.com/blog/cost/french-drain-price/ (Oct 5, 2026) |
| Labor rates | — | — | Landscape labor $50–$100/hr; designers about $200/hr | https://www.fixr.com/costs/landscaping (Jan 31, 2025) |
| Thumbtack | — | — | National average landscaping project $2,600; large-scale $10,160 | https://www.thumbtack.com/ca/san-diego/landscaping/ |

Gaps to fill before publishing local prices: sod, drip conversion, drought-tolerant conversion per sq ft, sprinkler repair, tree planting. Either quote the national band clearly labeled, or get two or three real local quotes.

---

## 4. Plants and materials vocabulary

Species names below are standard regional horticultural vocabulary, not numeric claims. I did not look up each plant's WUCOLS rating or confirm each against the SDCWA "Nifty 50" list in this session, so treat individual plant water-use ratings as **[UNVERIFIED]** and check them at WUCOLS (https://ccuh.ucdavis.edu/wucols — blocks automated requests) and Calscape (https://calscape.org/ — same) before citing a rating. SDCWA's own recommended lists are the "Nifty 50" and "Happy 100" (https://www.sdcwa.org/annualreport/2024/resources.php for the agency; plant lists referenced at https://www.sandiego.gov/public-utilities/sustainability/water-conservation/resources).

**California natives used in San Diego landscapes**
- Trees: coast live oak (*Quercus agrifolia*), Engelmann oak (*Quercus engelmannii*), Torrey pine (*Pinus torreyana*), western sycamore (*Platanus racemosa*), Catalina ironwood (*Lyonothamnus floribundus*).
- Shrubs: toyon (*Heteromeles arbutifolia*), lemonade berry (*Rhus integrifolia*), laurel sumac (*Malosma laurina*), manzanita (*Arctostaphylos* spp., e.g. 'Howard McMinn'), California lilac (*Ceanothus* spp.), coffeeberry (*Frangula californica*), bush anemone, coyote brush (*Baccharis pilularis* 'Pigeon Point').
- Sages and perennials: Cleveland sage (*Salvia clevelandii*), white sage (*Salvia apiana*), black sage (*Salvia mellifera*), California buckwheat (*Eriogonum fasciculatum*), California fuchsia (*Epilobium canum*), monkeyflower (*Diplacus aurantiacus*), California poppy (*Eschscholzia californica*), yarrow (*Achillea millefolium*).
- Grasses and succulents: deer grass (*Muhlenbergia rigens*), purple needlegrass (*Stipa pulchra*), Shaw's agave (*Agave shawii*), chalk dudleya (*Dudleya pulverulenta*), coast barrel cactus.

**Non-native drought-tolerant staples**
- Bougainvillea, lantana, rosemary (*Salvia rosmarinus*), lavender (*Lavandula* spp.), kangaroo paw (*Anigozanthos*), bird of paradise (*Strelitzia reginae*), pride of Madeira (*Echium candicans*), rockrose (*Cistus*), westringia, dwarf bottlebrush (*Callistemon* 'Little John'), blue chalksticks (*Senecio mandraliscae*), aeonium, aloe, *Agave attenuata*, jade, red yucca (*Hesperaloe parviflora*), Check any ornamental grass (for example Mexican feather grass or fountain grass) against the Cal-IPC inventory before recommending it: https://www.cal-ipc.org/plants/inventory/ (their invasive status was not looked up here, **[UNVERIFIED]**).
- Trees: jacaranda, Chinese elm, olive (fruitless cultivars), crape myrtle, palo verde 'Desert Museum', strawberry tree (*Arbutus* 'Marina'), queen palm, king palm, Mexican fan palm (invasive concerns), citrus and avocado.
- Fire-zone note: eucalyptus, pampas grass and other high-litter or invasive plants are the usual removal targets; confirm against the City's brush management guide before naming species as prohibited **[UNVERIFIED]**.

**Turf grasses**
- UC IPM describes tall fescue as a good general lawn species and the most common lawn grass in California, with good heat tolerance but bunch-type growth that needs reseeding. Kikuyugrass (*Pennisetum clandestinum*) is "well adapted to coastal regions within fifty miles of the ocean". St. Augustinegrass (*Stenotaphrum secundatum*) is covered on the same page. https://ipm.ucanr.edu/agriculture/turfgrass/turfgrass-species/
- The Water Conservation Garden's turf exhibit lists UC Verde buffalograss, seashore paspalum (*Paspalum vaginatum*), St. Augustine and zoysia (*Zoysia matrella*). https://thegarden.org/wp-content/uploads/2026/02/Turf-Exhibit.pdf
- Trade names used locally: "Marathon" (a tall fescue sod brand from Southland Sod; Marathon I, II, III), hybrid bermuda (Tifway 419, GN-1, Tifgreen), Kikuyu (often an invading weed in fescue lawns). Brand details **[UNVERIFIED]**; southlandsod.com did not respond.

**Hardscape materials**
- Interlocking concrete pavers (brands: Belgard https://www.belgard.com/ ; Angelus Paving Stones — site did not respond; Orco, Acker-Stone **[UNVERIFIED]**), travertine, porcelain pavers, flagstone (Arizona, bluestone), decomposed granite (natural or stabilized; "Coyote Gold" appears in a local contractor's project write-ups), gravel and river rock, Mexican beach pebble, boulders, concrete (broom, stamped, exposed aggregate), CMU block walls with stucco or stone veneer, segmental retaining wall (SRW) block with geogrid, Class II road base under pavers and turf.
- Paver standards body: Concrete Masonry & Hardscapes Association (CMHA), the successor to ICPI (merger history **[UNVERIFIED]**). https://www.masonryandhardscapes.org/

**Irrigation technology**
- Weather-based irrigation controllers (WBIC / "smart controllers"; EPA WaterSense labeled: https://www.epa.gov/watersense/watersense-labeled-controllers), soil moisture sensors, rain sensors, pressure-regulating spray bodies (PRS), high-efficiency rotating nozzles (Hunter MP Rotator: https://www.hunterirrigation.com/irrigation-product/mp-rotator/mp-rotator — blocks automated requests; Rain Bird: https://www.rainbird.com/), inline drip tubing (e.g. Netafim Techline), point-source emitters, bubblers, pressure regulators and filters on drip zones, backflow preventers, master valves and flow sensors, hydrozones, MAWA / ETWU water budgets, distribution uniformity (DU), irrigation audits.
- MWELO requires weather- or sensor-based controllers, pressure regulation and DU 0.65+ (section 2.1).

**Soil and amendments**
- Compost (MWELO rate 4 cu yd per 1,000 sq ft tilled 6 in), gypsum for sodic clay **[UNVERIFIED as a recommendation]**, organic mulch 3 in deep (shredded bark, arbor chips; City's Miramar Greenery product), inorganic mulch (gravel, DG) within Zone 0, soil lab test (texture, infiltration rate), gopher baskets and wire mesh under beds and turf.

**Standards, ratings and bodies**
- ASLA — American Society of Landscape Architects (https://www.asla.org/, blocks automated requests); California licenses landscape architects through the Landscape Architects Technical Committee (https://www.latc.ca.gov/).
- CLCA — California Landscape Contractors Association: https://www.clca.org/
- APLD — Association of Professional Landscape Designers: https://www.apld.org/
- CMHA / ICPI — paver installation standards: https://www.masonryandhardscapes.org/
- Irrigation Association — CIC, CLIA, CID certifications: https://www.irrigation.org/ (returned 503 at check time)
- WUCOLS — Water Use Classification of Landscape Species (UC Davis), the plant factor source named in MWELO §492.
- Sunset climate zones: https://sunset.com/garden/climate-zones/sunset-climate-zone-san-diego-area
- USDA Plant Hardiness Zone Map: https://planthardiness.ars.usda.gov/
- CIMIS — reference evapotranspiration network: https://cimis.water.ca.gov/
- ANSI A300 — tree care standards, published by TCIA: https://www.tcia.org/ ; ISA Certified Arborist.
- STC — Synthetic Turf Council: https://www.syntheticturfcouncil.org/ (blocks automated requests)
- ASABE/ICC 802-2020 — sprinkler and emitter standard named in MWELO.
- CSLB license classes: C-27 landscaping, C-53 pools, C-49 / D-49 tree service, C-8 concrete, D-06 concrete related services, D-12 synthetic products.
- UC Master Gardeners of San Diego County (free help desk): https://ucanr.edu/site/uc-master-gardener-program-san-diego-county ; UC Cooperative Extension San Diego gardens and landscapes: https://ucanr.edu/county/ucce-san-diego-county/gardens-landscapes
- Local demonstration gardens: The Water Conservation Garden, El Cajon (https://thegarden.org/); San Diego Botanic Garden, Encinitas (https://www.sdbg.org/).

---

## 5. Citable sources (each returned HTTP 200 on 2026-12-26 unless noted)

### 5A. Verified to load — codes, agencies, universities, standards bodies

| # | URL | The one fact it supports |
|---|---|---|
| 1 | https://www.law.cornell.edu/regulations/california/23-CCR-491 | MWELO applies at 500 sq ft new / 2,500 sq ft rehabilitated |
| 2 | https://www.law.cornell.edu/regulations/california/23-CCR-492 | Prescriptive rules: 3-in mulch, compost 4 cu yd/1,000 sq ft, turf max 25% residential |
| 3 | https://www.law.cornell.edu/regulations/california/23-CCR-493.1 | Soil management report requirement |
| 4 | https://www.law.cornell.edu/regulations/california/23-CCR-490.1 | MWELO fire-safe landscaping and HOA cross-reference |
| 5 | https://www.law.cornell.edu/regulations/california/16-CCR-832.27 | Legal definition of the C-27 landscaping contractor class |
| 6 | https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art02Division04.pdf | City water budget (ETAF 0.55) and brush zones 35 ft / 65 ft |
| 7 | https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art02Division03.pdf | City fence and retaining wall height limits |
| 8 | https://docs.sandiego.gov/municode/MuniCodeChapter12/Ch12Art09Division06.pdf | Grading permit triggers (5 ft cut/fill, 1 acre) |
| 9 | https://docs.sandiego.gov/municode/MuniCodeChapter14/Ch14Art03Division01.pdf | Coastal bluff rule: native or drought-tolerant plants only, 40-ft setback |
| 10 | https://docs.sandiego.gov/municode/MuniCodeChapter06/Ch06Art07Division38.pdf | Municipal code basis for water-use restrictions |
| 11 | https://www.sandiego.gov/sites/default/files/2025-02/when-is-a-permit-required.pdf | Permit needed for retaining walls over 3 ft above footing; fences up to 7 ft exempt |
| 12 | https://www.sandiego.gov/sites/default/files/dsdldc_landscapestandards_2016-04-05.pdf | ETo by community: 40 coastal, 47 mesa, 57 Rancho Bernardo |
| 13 | https://www.sandiego.gov/public-utilities/sustainability/water-conservation/water-use-restrictions | Watering only before 10 a.m. or after 6 p.m.; none within 48 hours of rain |
| 14 | https://www.sandiego.gov/public-utilities/sustainability/water-conservation/rebates | Rainwater rebate paused; free mulch up to 2 cu yd |
| 15 | https://www.sandiego.gov/public-utilities/customer-service/water-and-sewer-rates/water | 2026 water rates: $8.51 / $9.50 / $11.89 per HCF tiers |
| 16 | https://www.sandiego.gov/fire/community-risk-reduction/fire-zone-map | City fire hazard map effective Aug 30, 2025 |
| 17 | https://www.sandiego.gov/sites/default/files/2026-05/2026-2-12-state-mandated-zone-zero-requirements-set-to-go-into-effect-to-build-wildfire-resilience.pdf | Zone 0 in the City; two-thirds of City property in Very High zones |
| 18 | https://www.sandiego.gov/sites/default/files/2026-01/state-board-forestry-fire-protection-zone-0-faq.pdf | State Board of Forestry Zone 0 FAQ as hosted by the City |
| 19 | https://www.sandiego.gov/fire/services/brush | Owner responsibility for defensible space; Zone 0 dates |
| 20 | https://www.sandiego.gov/sites/default/files/2025-06/2025_lra_fhsz_faqs.pdf | 2025 fire hazard severity zone FAQ |
| 21 | https://www.sandiego.gov/sites/default/files/2023-01-03_coastal_overly_zone.pdf | Coastal Overlay Zone map |
| 22 | https://www.sandiego.gov/development-services/forms-publications/information-bulletins/220 | Information Bulletin 220, standard fences |
| 23 | https://www.sandiego.gov/public-utilities/sustainability/water-conservation/resources | City water conservation resources and plant lists |
| 24 | https://www.sdcwa.org/wp-content/uploads/2026/04/Turf-Removal-Rebate-Process-Flyer-Spring-2026-1.pdf | Turf rebate starts at $2.00/sq ft; 250–5,000 sq ft residential |
| 25 | https://www.sdcwa.org/member-agencies/ | SDCWA member agency list |
| 26 | https://www.sdcwa.org/annualreport/2024/resources.php | SDCWA member agencies and contacts |
| 27 | https://socalwatersmart.com/en/residential/rebates/available-rebates/turf-replacement-program/ | $2/sq ft up to 5,000 sq ft; synthetic turf not approved |
| 28 | https://socalwatersmart.com/en/residential/rebates/available-rebates/irrigation-controllers/ | Smart controller rebate from $80 |
| 29 | https://socalwatersmart.com/en/residential/rebates/available-rebates/rain-barrels-cisterns/ | Rain barrel rebate from $35; cistern from $250 |
| 30 | https://socalwatersmart.com/en/residential/rebates/available-rebates/sprinkler-nozzles/ | Rotating nozzle rebate from $2 each, minimum 15 |
| 31 | https://www.sandiegocounty.gov/content/sdc/dpw/watersheds/RebatesIncentives/Turf_Replacement.html | County Waterscape Rebate Program requirements |
| 32 | https://www.sandiegocounty.gov/content/sdc/sdcfa/prevention/defensible-space.html | County defensible space: 50 ft and 100 ft zones |
| 33 | https://www.sandiegocounty.gov/content/dam/sdc/pds/advance/LandscapeOrdinance/Water-Efficient-Landscape-Design-Manual-2020-Appendix-K.pdf | County landscape manual points to SDCWA "find your water district" |
| 34 | https://www.waterboards.ca.gov/conservation/nonfunctional-turf.html | AB 1572 non-functional turf deadlines |
| 35 | https://california.public.law/codes/water_code_section_10608.14 | AB 1572 dates: 2027 / 2028 / 2029 / 2031 |
| 36 | https://california.public.law/codes/civil_code_section_4735 | HOAs cannot prohibit low-water plants or artificial turf |
| 37 | https://california.public.law/codes/public_resources_code_section_4291 | 100 ft defensible space; ember-resistant zone |
| 38 | https://www.cslb.ca.gov/Resources/GuidesAndPublications/Fast_Facts-Landscaping_2025.pdf | $1,000 license threshold; down payment max 10% or $1,000 |
| 39 | https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf | AB 2622 raised the exemption from $500 to $1,000 on Jan 1, 2025 |
| 40 | https://ww2.arb.ca.gov/node/16486 | New small off-road engines zero-emission from model year 2024 |
| 41 | https://ww2.arb.ca.gov/our-work/programs/small-off-road-engines-sore | CARB small off-road engine program |
| 42 | https://www.weather.gov/source/sgx/climate/LAXWRKPCP | Normal rainfall: San Diego 9.79 in, Oceanside 11.86, Ramona 16.04 |
| 43 | https://cimis.water.ca.gov/ | State reference evapotranspiration network |
| 44 | https://planthardiness.ars.usda.gov/ | USDA hardiness zones (10b coast, 10a inland, 9b Ramona/Alpine) |
| 45 | https://ipm.ucanr.edu/home-and-landscape/pocket-gophers/ | Gopher baskets and wire mesh; repellents do not work |
| 46 | https://ipm.ucanr.edu/legacy_assets/pdf/pestnotes/pnpocketgophers.pdf | UC Pest Note on pocket gophers |
| 47 | https://ipm.ucanr.edu/agriculture/turfgrass/turfgrass-species/ | Tall fescue most common California lawn grass; kikuyugrass coastal |
| 48 | https://ucanr.edu/site/uc-master-gardener-program-san-diego-county | UC Master Gardeners of San Diego County help desk |
| 49 | https://ucanr.edu/county/ucce-san-diego-county/gardens-landscapes | UC Cooperative Extension San Diego landscape resources |
| 50 | https://soilseries.sc.egov.usda.gov/OSD_Docs/D/DIABLO.html | Diablo clay soil series |
| 51 | https://soilseries.sc.egov.usda.gov/OSD_Docs/V/VISTA.html | Vista series formed from decomposed granite |
| 52 | https://websoilsurvey.nrcs.usda.gov/ | Address-level soil lookup |
| 53 | https://sunset.com/garden/climate-zones/sunset-climate-zone-san-diego-area | Sunset zone descriptions (23, 24 and inland zones) |
| 54 | https://www.cal-ipc.org/plants/inventory/ | California invasive plant inventory |
| 55 | https://thegarden.org/ | Water Conservation Garden, El Cajon |
| 56 | https://thegarden.org/wp-content/uploads/2026/02/Turf-Exhibit.pdf | Low-water turf alternatives exhibit |
| 57 | https://www.sdbg.org/ | San Diego Botanic Garden, Encinitas |
| 58 | https://www.clca.org/ | California Landscape Contractors Association |
| 59 | https://www.apld.org/ | Association of Professional Landscape Designers |
| 60 | https://www.masonryandhardscapes.org/ | CMHA (formerly ICPI) paver standards |
| 61 | https://www.epa.gov/watersense/watersense-labeled-controllers | WaterSense labeled irrigation controllers |
| 62 | https://www.tcia.org/ | Tree Care Industry Association (ANSI A300) |
| 63 | https://www.belgard.com/ | Paver manufacturer |
| 64 | https://www.rainbird.com/ | Irrigation manufacturer |
| 65 | https://www.rsfassociation.org/Files/Library/CHAPTER42LANDSCAPEREGULATION.PDF | Rancho Santa Fe Art Jury jurisdiction over landscape plans |
| 66 | https://www.rainbowmwd.ca.gov/detachment-faq | Rainbow MWD left SDCWA Nov 1, 2024 |
| 67 | https://www.delmar.ca.us/920/Fire-Hazard-Severity-Zone-Map-Updates | Del Mar fire hazard map update |
| 68 | https://wildfiretaskforce.org/california-board-of-forestry-approves-first-in-the-nation-zone-0-defensible-space-regulations/ | Board of Forestry approved Zone 0 on Aug 19, 2026 |
| 69 | https://www.otaywater.gov/ ; https://www.sweetwater.org/ ; https://www.padredam.org/ ; https://www.olivenhain.com/ ; https://www.vidwater.org/ ; https://www.sfidwater.org/ ; https://www.fpud.com/ ; https://www.escondido.gov/ ; https://www.poway.org/ ; https://www.cityofsanteeca.gov/ | Local water agency / city home pages (homepages only; rates not extracted) |

### 5B. Verified to load — news and price sources (non-social)

| URL | Fact |
|---|---|
| https://inewsource.org/2025/03/25/san-diego-fire-hazard-data/ | Poway nearly 80% very-high fire hazard |
| https://timesofsandiego.com/crime/2025/03/26/san-diego-county-fire-maps-updated-showing-growing-wildfire-hazard/ | Same data, republished |
| https://www.kpbs.org/news/2019/12/20/gas-powered-leaf-blower-ban-goes-effect-encinitas | Encinitas gas leaf blower ban |
| https://www.installitdirect.com/pricing/ | Local contract price bands |
| https://www.installitdirect.com/pavers-cost/ ; https://installitdirect.com/artificial-grass-cost ; https://www.installitdirect.com/?p=176295 ; https://www.installitdirect.com/?p=176344 | Local paver, turf, wall and drain prices |
| https://www.homeblue.com/french-drain/san-diego-ca-french-drain-cost.htm ; https://www.homeblue.com/sprinkler-system/san-diego-ca-sprinkler-system-cost.htm | Modeled San Diego prices |
| https://www.lawnstarter.com/san-diego-ca-lawn-care | Average San Diego mowing price $48.59 |
| https://www.lawnstarter.com/blog/cost/landscaping-price/ ; https://www.lawnstarter.com/blog/cost/retaining-wall-price/ ; https://www.lawnstarter.com/blog/cost/xeriscaping-price/ | National price bands |
| https://www.fixr.com/costs/landscaping | National price bands |
| Wikipedia articles listed in section 1 (e.g. https://en.wikipedia.org/wiki/La_Jolla) | Population, coordinates, landmarks |

### 5C. Real sources that did NOT verify (blocked automated requests or timed out) — check in a browser before citing

| URL | Status seen | Would support |
|---|---|---|
| https://water.ca.gov/Programs/Water-Use-And-Efficiency/Urban-Water-Use-Efficiency/Model-Water-Efficient-Landscape-Ordinance | 403 | DWR's MWELO page |
| https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=4735 | 403 | Official statute text (mirror at public.law loads) |
| https://www.cslb.ca.gov/About_us/Library/Licensing_Classifications/Licensing_Classifications_Detail.aspx?Class=C-27 | 200 earlier in session, 403 on recheck | CSLB C-27 page |
| https://bof.fire.ca.gov/projects-and-programs/defensible-space-zones-0-1-and-2 | 403 | Board of Forestry Zone 0 project page |
| https://osfm.fire.ca.gov/fhsz | 403 | State fire hazard severity zone maps |
| https://www.fire.ca.gov/dspace ; https://readyforwildfire.org/prepare-for-wildfire/defensible-space/ | 403 | CAL FIRE defensible space guidance |
| https://ccuh.ucdavis.edu/wucols ; https://wucols.ucdavis.edu/ | 403 | WUCOLS plant water-use ratings |
| https://mg.ucanr.edu/Gardening/ClimateZones | 403 | UC Master Gardener climate zone explainer |
| https://calscape.org/ | 403 | CNPS native plant database |
| https://www.cnpssd.org/ | timeout | CNPS San Diego chapter |
| https://www.asla.org/ ; https://www.syntheticturfcouncil.org/ ; https://www.ansi.org/ | 403 | Standards bodies |
| https://www.irrigation.org/ | 503 | Irrigation Association |
| https://www.hunterirrigation.com/irrigation-product/mp-rotator/mp-rotator | 403 | MP Rotator product page |
| https://www.angeluspaving.com/ ; https://southlandsod.com/ | timeout | Local paver and sod suppliers |
| https://hwd.com/ ; https://www.vwd.org/ ; https://www.carlsbadca.gov/departments/public-works/water ; https://www.chulavistaca.gov/ ; https://www.encinitasca.gov/ ; https://www.amwater.com/caaw/ ; https://www.ramonawater.org/ | 403 / timeout | Helix, Vallecitos, Carlsbad, Chula Vista, Encinitas, Cal-Am, Ramona water pages |
| https://saveourwater.com/ | 403 | State conservation site |
| https://www.sdcwa.org/find-your-water-district | not checked | Address-to-water-agency lookup |

---

## 6. Open items (not confirmed in this session)

1. Per-city water agency pairings and each agency's rates and watering-day rules (only City of San Diego rates were extracted).
2. County Waterscape Rebate dollar amounts.
3. Whether statewide Zone 0 regulations have cleared the Office of Administrative Law, and the City's Feb 12 vs Feb 28, 2026 date discrepancy.
4. Local gas leaf blower bans other than Encinitas; any San Diego County city ban on artificial turf under SB 676.
5. Sunset zone per community; neighborhood-level soil claims (use Web Soil Survey per address).
6. Rancho Bernardo population (Wikipedia figure looks wrong); Pacific Beach and North Park populations.
7. Local prices for sod, drip conversion, drought-tolerant conversion, sprinkler repair and tree planting.
8. CIMIS ETo zone numbers (the City's ETo table was used instead); current content of City Information Bulletin 221.
9. HOA prevalence by community.
