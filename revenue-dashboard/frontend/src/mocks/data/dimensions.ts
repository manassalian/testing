// // AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// // Generated from excel_extract_sampled.json

// // Inline types to avoid conflicts
// export interface Country {
//   code: string;
//   currency: string;
// }

// export interface Customer {
//   name: string;
//   country: string;
// }

// export interface Product {
//   businessUnit: string;
//   mainProduct: string;
//   subProduct: string;
//   productItem: string;
// }

// // DIM Interfaces
// export interface DimCustomer {
//   Customer_Key: number;
//   Account_Name: string;
//   Country_Code: string;
// }

// export interface DimProduct {
//   Product_Key: number;
//   Business_Unit: string;
//   Main_Product_Name: string;
//   Sub_Product_Name: string;
//   Product_Item_Name: string;
//   GCOAERP: string;
// }

// export interface DimGeography {
//   Country_Key: number;
//   Country_Code: string;
//   Country: string;
//   Region: string;
// }

// export interface DimDate {
//   Date_Key: number;
//   Date: Date;
//   Year: number;
//   Month: string;
//   Month_Number: number;
//   Quarter: string;
// }

// export interface Channel {
//   Channel_Key: number;
//   Channel_Name: string;
// }

// export const DIM_CHANNEL: Channel[] = [
//   { Channel_Key: 1, Channel_Name: 'Email' },
//   { Channel_Key: 2, Channel_Name: 'Phone' },
//   { Channel_Key: 3, Channel_Name: 'Web' },
//   { Channel_Key: 4, Channel_Name: 'Chat' },
//   { Channel_Key: 5, Channel_Name: 'Portal' },
// ];


// export const countries: Country[] = [
//   { code: 'BE', currency: 'EUR' },
//   { code: 'CH', currency: 'CHF' },
//   { code: 'DE', currency: 'EUR' },
//   { code: 'DK', currency: 'DKK' },
//   { code: 'EE', currency: 'EUR' },
//   { code: 'ES', currency: 'EUR' },
//   { code: 'FI', currency: 'EUR' },
//   { code: 'FR', currency: 'EUR' },
//   { code: 'GB', currency: 'GBP' },
//   { code: 'IE', currency: 'EUR' },
//   { code: 'IS', currency: 'EUR' },
//   { code: 'IT', currency: 'EUR' },
//   { code: 'JP', currency: 'EUR' },
//   { code: 'LT', currency: 'EUR' },
//   { code: 'LU', currency: 'EUR' },
//   { code: 'LV', currency: 'EUR' },
//   { code: 'NL', currency: 'EUR' },
//   { code: 'NO', currency: 'NOK' },
//   { code: 'PL', currency: 'PLN' },
//   { code: 'RO', currency: 'RON' },
//   { code: 'SE', currency: 'SEK' },
//   { code: 'SI', currency: 'EUR' },
//   { code: 'SJ', currency: 'EUR' },
//   { code: 'SK', currency: 'EUR' },
//   { code: 'Unknown', currency: 'EUR' },
// ];

// export const customers: Customer[] = [
//   { name: 'Citymesh 0G', country: 'BE' },
//   { name: 'XXL Europe GmbH', country: 'CH' },
//   { name: 'Oostdam Metallhandels GmbH', country: 'DE' },
//   { name: 'Læge Peter Søndergaard', country: 'DK' },
//   { name: 'Lyngby Bagsværd Lægehus I/S', country: 'DK' },
//   { name: 'Hovgaard Md v/Morten Hovgaard-Sveen', country: 'DK' },
//   { name: 'Farsø Lægehus', country: 'DK' },
//   { name: 'Speciallæge Vesal Khalid', country: 'DK' },
//   { name: 'Eksistentia', country: 'DK' },
//   { name: 'Tømrer- og Snedkerfirma Kolster A/S', country: 'DK' },
//   { name: 'Psykolog Mette Mørk', country: 'DK' },
//   { name: 'Bagsværd Hudklinik v/Katrine Togsverd-Bo', country: 'DK' },
//   { name: 'Autoriseret Kloak- og Murermester Emil Andersen & Søn ApS', country: 'DK' },
//   { name: 'Familielægen Højbjerg I/S', country: 'DK' },
//   { name: 'Liv I Praksis', country: 'DK' },
//   { name: 'Læge Hans Tinggaard', country: 'DK' },
//   { name: 'Rose Poultry A/S', country: 'DK' },
//   { name: 'Vir Medical', country: 'DK' },
//   { name: 'Aros Stilladser ApS', country: 'DK' },
//   { name: 'Stenhus Gymnasium Selvejende Institution', country: 'DK' },
//   { name: 'Klinik For Fodterapi v/Vivian K.T.Nielsen', country: 'DK' },
//   { name: 'Speciallæge Tormod Labianca', country: 'DK' },
//   { name: 'Psykolog Martin Steffensen', country: 'DK' },
//   { name: 'Lone Vestergaard', country: 'DK' },
//   { name: 'Psykologdk v/ Roland M. Lozon', country: 'DK' },
//   { name: 'Tuesbøl Træbyg ApS', country: 'DK' },
//   { name: 'Lægerne Damsøvænget I/S', country: 'DK' },
//   { name: 'Aase Jeppesen', country: 'DK' },
//   { name: 'Jette Wied Hatting Psykologi', country: 'DK' },
//   { name: 'Psykolog Mette Sloth Huss', country: 'DK' },
//   { name: 'Murermester Arne Hansen, Bredebro ApS Under Konkurs', country: 'DK' },
//   { name: 'Lægerne Dalgasgade I/S', country: 'DK' },
//   { name: 'Interessentskabet Køgevej 129 A', country: 'DK' },
//   { name: 'Lene Fugmann Christensen', country: 'DK' },
//   { name: 'Mit Lægehus Rødovre I/S', country: 'DK' },
//   { name: 'Familiepsykologmettebruun.DK', country: 'DK' },
//   { name: 'Familiekiropraktik ApS', country: 'DK' },
//   { name: 'Psykolog - Cederberg v/Nina Rikke Cederberg Thunbo', country: 'DK' },
//   { name: 'Familielægerne I Hobro I/S', country: 'DK' },
//   { name: 'Odense Stress og Smerteklinik, Kropspsyke/ Birgitte Bisted', country: 'DK' },
//   { name: 'Ndi Ejendomme Danmark ApS', country: 'DK' },
//   { name: 'Wallstrøm & Bloch-Kristiansen I/S', country: 'DK' },
//   { name: 'Lægehuset Æblegården I/S', country: 'DK' },
//   { name: 'Bregnbak Medical / Boostdevelopers / Copenhagen Soundbox', country: 'DK' },
//   { name: 'Psykologisk Klinik Sorø v/ Axel Brandt Lumholt', country: 'DK' },
//   { name: 'Speciallæge Jon Thomsen Juhlin', country: 'DK' },
//   { name: 'Gunhild Carlsen', country: 'DK' },
//   { name: 'Psykiatrisk Klinik I Hobro', country: 'DK' },
//   { name: 'Dine Øjenlæger - Miriam Kolko og Kim Holmgaard ApS', country: 'DK' },
//   { name: 'Speciallægeselskabet Christian Holkmann Olsen ApS', country: 'DK' },
//   { name: 'Lægerne I Vrå I/S', country: 'DK' },
//   { name: 'Ørelægen Stenhuset', country: 'DK' },
//   { name: 'Øre, Næse, Hals Klinikken I Ballerup', country: 'DK' },
//   { name: 'Ortopædisk Klinik ApS', country: 'DK' },
//   { name: 'Tandlægeklinik v/Dann Jakobsen', country: 'DK' },
//   { name: 'Klinik For Fodterapi v/Carin Larsen', country: 'DK' },
//   { name: 'Cp65', country: 'DK' },
//   { name: 'Buch People I/S', country: 'DK' },
//   { name: 'Læge Carsten Bøttcher', country: 'DK' },
//   { name: 'Lægerne I Risvangen I/S', country: 'DK' },
//   { name: 'Distreal Nsf 1 Greve ApS', country: 'DK' },
//   { name: 'Læge Helen Bonnen', country: 'DK' },
//   { name: 'Familielægerne Thy I/S', country: 'DK' },
//   { name: 'Psykologhuset Grønnegade V. Ann Fielsøe Petersen', country: 'DK' },
//   { name: 'Pernille Alsløw', country: 'DK' },
//   { name: 'Kampmann Tag og Facade A/S', country: 'DK' },
//   { name: 'Prakt. Læge Stine F. Andersen v/Stine Fjermedal Andersen', country: 'DK' },
//   { name: 'Nyborg Lægehus I/S', country: 'DK' },
//   { name: 'Kontext v/Regina-Elisabeth Wiman', country: 'DK' },
//   { name: 'Lægeklinikken Hørsholm ApS', country: 'DK' },
//   { name: 'Danfys v/Dan Østergaard', country: 'DK' },
//   { name: 'Øjenklinikken Holmgaard v/Kim Holmgaard', country: 'DK' },
//   { name: 'Kiropraktisk Klinik Ishøj ApS', country: 'DK' },
//   { name: 'Speciallæge Jan Green Toft', country: 'DK' },
//   { name: 'Læge Pernille Jørgensen', country: 'DK' },
//   { name: 'Karlslunde Lægeklinik I/S', country: 'DK' },
//   { name: 'Psykologisk Klinik v/Cand. Psych. Kirsten Grabbert', country: 'DK' },
//   { name: 'Psykoligisk Praksis v/Pia Christiansen', country: 'DK' },
//   { name: 'Lægeklinikken v/Christian Müller', country: 'DK' },
//   { name: 'Speciallægeselskabet Østbyens Øjenklinik ApS', country: 'DK' },
//   { name: 'Ll. Colbjørnsensgade 2-4 A/S', country: 'DK' },
//   { name: 'Malerfirmaet Mikkelsen & Ludvigsen A/S', country: 'DK' },
//   { name: 'Capilum ApS', country: 'DK' },
//   { name: 'Læge Christian Mose-Christensen', country: 'DK' },
//   { name: 'Bagsværd Lægehus I/S', country: 'DK' },
//   { name: 'Lægerne Vejlø og Vegger I/S', country: 'DK' },
//   { name: 'Psykolog Janne Mønsted Gylstorff', country: 'DK' },
//   { name: 'Lægeklinikken Kolding I/S', country: 'DK' },
//   { name: 'Cmrf Kg3 Propco ApS', country: 'DK' },
//   { name: 'Kronjyllands Malerfirma A/S', country: 'DK' },
//   { name: 'Svendborgsund Lægerne ApS', country: 'DK' },
//   { name: 'Lægerne Ved Stranden I/S', country: 'DK' },
//   { name: 'Kæbekirurgisk Aftalesygehus I/S', country: 'DK' },
//   { name: 'Regionsklinik Sindal', country: 'DK' },
//   { name: 'Psykolog Gitte Meldgaard v/Gitte Meldgaard Andersen', country: 'DK' },
//   { name: 'Psykologisk Klinik Kalundborg v/Marianne Runberg', country: 'DK' },
//   { name: 'Hudklinikken.DK', country: 'DK' },
//   { name: 'Lægehuset Østergade I/S', country: 'DK' },
//   { name: 'Læge Sys Melchiors', country: 'DK' },
//   { name: 'Stenlillelægerne I/S', country: 'DK' },
//   { name: 'Speciallæge Lotte Rosenvinge', country: 'DK' },
//   { name: 'Lægehuset Stubbekøbing I/S', country: 'DK' },
//   { name: 'Tjek Foden', country: 'DK' },
//   { name: 'Psykolog Per Ingebrigtsen', country: 'DK' },
//   { name: 'Thomsens Malerfirma ApS', country: 'DK' },
//   { name: 'Psykolog Hjælp Praksis Alvira', country: 'DK' },
//   { name: 'Ortopædkirurgi v/Christian Gede', country: 'DK' },
//   { name: 'Lizzi Hald Larsen', country: 'DK' },
//   { name: 'Homunculus', country: 'DK' },
//   { name: 'Rødovrevej Lægehus I/S', country: 'DK' },
//   { name: 'Pz Finans ApS', country: 'DK' },
//   { name: 'Euroeyes ApS', country: 'DK' },
//   { name: 'Byens Lægehus I/S', country: 'DK' },
//   { name: 'Folkelægen Bryrup', country: 'DK' },
//   { name: 'Ilbro Tømrer- og Maskinsnedkeri v/John Leo Jensen', country: 'DK' },
//   { name: 'Ørelæge Mikkel Christian Alanin', country: 'DK' },
//   { name: 'John Schmidt', country: 'DK' },
//   { name: 'Psykolog Mette Nørgård', country: 'DK' },
//   { name: 'Vaccinationscenter Cph I/S', country: 'DK' },
//   { name: 'Cityklinikken I/S', country: 'DK' },
//   { name: 'Psykolog Anni Andreasen', country: 'DK' },
//   { name: 'Psykolog Anette Sørensen', country: 'DK' },
//   { name: 'Ungdomspsykologisk Praksis v/ Helle Munk-Petersen', country: 'DK' },
//   { name: 'Psykologisk Konsultation v/Stine Bay-Hansen', country: 'DK' },
//   { name: 'Speciallæge Horsager', country: 'DK' },
//   { name: 'Lægehuset Augustenborg I/S Ved Jette S. Andersen, Steen Ruwald', country: 'DK' },
//   { name: 'Speciallægeselskabet Jesper Pedersen ApS', country: 'DK' },
//   { name: 'Allergi- og Lungeklinikken I Vanløse I/S', country: 'DK' },
//   { name: 'Fynsk A/S', country: 'DK' },
//   { name: 'Speciallæge Kim Werther', country: 'DK' },
//   { name: 'Lægeklinikken Hostrups Have', country: 'DK' },
//   { name: 'Franks Fabrik v/Frank Lundum', country: 'DK' },
//   { name: 'Lægerne Jernbane Alle I/S', country: 'DK' },
//   { name: 'Psykolog Ralph Balling', country: 'DK' },
//   { name: 'Janni Sjørslev', country: 'DK' },
//   { name: 'Psykologhuset Haderslev', country: 'DK' },
//   { name: 'Aalborg Psykolog Praksis', country: 'DK' },
//   { name: 'Lægehuset Tolskovvej I/S', country: 'DK' },
//   { name: 'Reumaklinik Roskilde I/S', country: 'DK' },
//   { name: 'Kiropraktisk Klinik, Jesper Vesterlund ApS', country: 'DK' },
//   { name: 'Rådhusparken ApS', country: 'DK' },
//   { name: 'Flügger Farver v/Morten Hyllested', country: 'DK' },
//   { name: 'Øre-Næse-Halsklinikken Øresund v/Charlotte Ingvardsen', country: 'DK' },
//   { name: 'Lægerne Lynge Bytorv', country: 'DK' },
//   { name: 'Øjenklinikken Hobro', country: 'DK' },
//   { name: 'Privathospitalet H.C. Andersen Klinikken A/S', country: 'DK' },
//   { name: 'Jørn Janby ApS', country: 'DK' },
//   { name: 'Speciallæge Malene Schou Nielsson', country: 'DK' },
//   { name: 'Speciallæge I Psykiatri Claus Refshammer/De Psykiatriske Speciallæger', country: 'DK' },
//   { name: 'A.V. Jeppesen Tømrer- og Snedker- Mestre A/S', country: 'DK' },
//   { name: 'Vejgaard Kiropraktisk Klinik', country: 'DK' },
//   { name: 'Malerfirmaet Kildahl ApS', country: 'DK' },
//   { name: 'Psykologpraksis v/Marianne Jermiin', country: 'DK' },
//   { name: 'Amagerbro Øjenklinik I/S', country: 'DK' },
//   { name: 'Frederiksberg Hjerteklinik', country: 'DK' },
//   { name: 'Othonia - Almen Medicinsk Lægeklinik ApS', country: 'DK' },
//   { name: 'Lægerne Skovbrynet', country: 'DK' },
//   { name: 'Læge Lenka Kromann', country: 'DK' },
//   { name: 'Cbre Teknisk Servicepartner A/S', country: 'DK' },
//   { name: 'Læge Maria Eiholm Frederiksen', country: 'DK' },
//   { name: 'Ejendomsselskabet Company House ApS', country: 'DK' },
//   { name: 'Psykologpraksis v/ Susanne Wich', country: 'DK' },
//   { name: 'Copenhagen Towers Office ApS', country: 'DK' },
//   { name: 'Speciallæge I Øre-, Næse- og Halssygdomme v/ Gitte Obel', country: 'DK' },
//   { name: 'Gynækologisk Klinik Sønderborg', country: 'DK' },
//   { name: 'Hanne Erritzøe', country: 'DK' },
//   { name: 'Psykologisk Rådgivning v/Bjarne Thuesen Cantio', country: 'DK' },
//   { name: 'Speciallægerne Budolfi Plads 1-3 9000 Aalborg I/S', country: 'DK' },
//   { name: 'Kdpsyk v/Kirsten Dichmann', country: 'DK' },
//   { name: 'Lægehuset. Rådhusvej. Sorø ApS', country: 'DK' },
//   { name: 'Speciallæge Henning Andersen', country: 'DK' },
//   { name: 'Å Huse A/S', country: 'DK' },
//   { name: 'Psykolog Mette Thuesen', country: 'DK' },
//   { name: 'Ks Byg ApS', country: 'DK' },
//   { name: 'Speciallæge Mads Stefan Lorentzen', country: 'DK' },
//   { name: 'Klinik For Psykisk Sundhed', country: 'DK' },
//   { name: 'Lægerne Thuesvej I/S', country: 'DK' },
//   { name: 'Psykolog Henrik Bilstrup Nielsen', country: 'DK' },
//   { name: 'Privat Praktiserende Psykolog v/Gitte Schmidt Hansen', country: 'DK' },
//   { name: 'Psykolog Sissel Brønserud', country: 'DK' },
//   { name: 'Skanfeld ApS', country: 'DK' },
//   { name: 'Psykologerne I Nordsjælland', country: 'DK' },
//   { name: 'Glostrup Lægecenter I/S', country: 'DK' },
//   { name: 'Læge Torben Müller', country: 'DK' },
//   { name: 'Læge Alexandra Lenzberg Bjørn', country: 'DK' },
//   { name: 'Claes Brix', country: 'DK' },
//   { name: 'Mr Medical', country: 'DK' },
//   { name: 'Ane K. Ryborg', country: 'DK' },
//   { name: 'Trelleborgklinikken I/S', country: 'DK' },
//   { name: 'Speciallægeselskabet Kim Møller-Andersen ApS', country: 'DK' },
//   { name: 'Læge Dorthe Deding', country: 'DK' },
//   { name: 'Trianglen Propco A/S', country: 'DK' },
//   { name: 'Ac 2,0 Holding ApS', country: 'DK' },
//   { name: 'Dampskibsselskabet Norden A/S', country: 'DK' },
//   { name: 'Øresund Øjenklinik I/S', country: 'DK' },
//   { name: 'Center For Resiliens - Forskning & Praksis', country: 'DK' },
//   { name: 'Læge Christel Jackson', country: 'DK' },
//   { name: 'Consulo', country: 'DK' },
//   { name: 'B og U Klinik Århus ApS', country: 'DK' },
//   { name: 'OU Module Tech', country: 'EE' },
//   { name: 'NORDIC MEDICAL CENTER SL.', country: 'ES' },
//   { name: 'Kiinteistö Oy Mansku 4', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Opaalikuja 2', country: 'FI' },
//   { name: 'Fazer Makeiset Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Vapaalantie 8', country: 'FI' },
//   { name: 'Kiinteistö Oy Kuusamo Rukankyläntie 15', country: 'FI' },
//   { name: 'Asunto Oy Turun Pukkilan Harmony', country: 'FI' },
//   { name: 'Kiinteistö Oy Oulun Visiolinja 27', country: 'FI' },
//   { name: 'Asunto Oy Järvenpään Viila', country: 'FI' },
//   { name: 'Metso Finland Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Ristisuonraitti 4', country: 'FI' },
//   { name: 'Kiinteistö Oy Saarensahra', country: 'FI' },
//   { name: 'Kiinteistö Oy Korson kauppakeskus', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Sintteri', country: 'FI' },
//   { name: 'Sponda Real Estate Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Koskipuistonkulma', country: 'FI' },
//   { name: 'Valmet Flow Control Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Ruosilantie 16', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Meesakatu 2', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Punanotkonkatu 2', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Robusta', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Ratatie 11', country: 'FI' },
//   { name: 'Kiinteistö Oy Innova 4', country: 'FI' },
//   { name: 'Kiinteistö Oy Espoon Keilalahden ABCD-talot', country: 'FI' },
//   { name: 'Kiinteistö Oy Hyvinkään Hakakalliontie 13', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Suvilahdenkatu 6', country: 'FI' },
//   { name: 'Kiinteistö Oy Keravan Kettinkikuja 1', country: 'FI' },
//   { name: 'NSF IV Logistics Kurikantie 202 Oy', country: 'FI' },
//   { name: 'Asunto Oy Espoon Ylismäentie 12 E', country: 'FI' },
//   { name: 'Kiinteistö Oy Voivalan Rauhalinnantie 31', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Kylänpääntie 4 A', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Antaksentie 4', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Saturnus', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Franzeninaukio', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Pohjoinen Rautatiekatu 25', country: 'FI' },
//   { name: 'NRC Group Finland Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Artun Hoiva-asunnot', country: 'FI' },
//   { name: 'Turku High Tech Centre 2 Oy', country: 'FI' },
//   { name: 'Asunto Oy Hyvinkään Astreankatu 27', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Vernissakatu 5', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Niemenrannan Aaria', country: 'FI' },
//   { name: 'Kiinteistö Oy Oulun Moreenikuja 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Järvenpään Helmi', country: 'FI' },
//   { name: 'Asunto Oy Keravan Tapulikatu 30', country: 'FI' },
//   { name: 'Kiinteistö Oy Hollolan Tarmontie 2-4', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Heittoniitynkuja 6 C-D', country: 'FI' },
//   { name: 'Kiinteistö Oy Kauppakeskus Columbus', country: 'FI' },
//   { name: 'Asunto Oy Villa Alfonso', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Keinutie 9d', country: 'FI' },
//   { name: 'Kiinteistö Oy Jyväskylän Piippukatu 2', country: 'FI' },
//   { name: 'Valmet Technologies Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Pohjavedenkatu 4', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Saariniemenkatu 6', country: 'FI' },
//   { name: 'Asunto Oy Espoon Valakuja 8', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Kivistön Palvelukoti', country: 'FI' },
//   { name: 'Kiinteistö Oy Paimion Teollisuustie', country: 'FI' },
//   { name: 'As. Oy Helsingin Haapaniemenkatu 11', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Poukama', country: 'FI' },
//   { name: 'Patria Oyj', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Neilikkatie 15', country: 'FI' },
//   { name: 'Asunto Oy Oulun Jalohaukantie 1', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Ruoholahden Parkki', country: 'FI' },
//   { name: 'Kiinteistö Oy Kuusamo Rukatunturintie 8', country: 'FI' },
//   { name: 'Kiinteistö Oy Kuopion Käsityökatu 41', country: 'FI' },
//   { name: 'Asunto Oy Turun Nuutintie 7', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Paciuksenkatu 19', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Bertha Pauligin katu 1', country: 'FI' },
//   { name: 'Asunto Oy Nurmijärven Päivävaara', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Agricolankatu 1', country: 'FI' },
//   { name: 'AN Sähkötekniikka Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Itämerentalo', country: 'FI' },
//   { name: 'Chemigate Oy', country: 'FI' },
//   { name: 'Sponda Investment Properties A Oy', country: 'FI' },
//   { name: 'Stark Suomi Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Kajaanin Kauppakatu 5', country: 'FI' },
//   { name: 'GreenUp Group Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Hyvinkään Burger', country: 'FI' },
//   { name: 'Koy Lappeenrannan Korpikunnaankatu 1', country: 'FI' },
//   { name: 'NSF V Logistics Kytömaankatu 2 Oy', country: 'FI' },
//   { name: 'Solum Asumispalvelut Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Porvoon Sinivuokontie 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Tammiston Kauppatie 33', country: 'FI' },
//   { name: 'MSK Plast Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Kyllikinportti 2', country: 'FI' },
//   { name: 'Asunto Oy Lahden Sorvarinkatu 5', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Louhoskuja 4', country: 'FI' },
//   { name: 'Hämeenlinnan seudun Opiskelija-asuntosäätiö sr', country: 'FI' },
//   { name: 'Asunto Oy Turun Vähäheikkiläntie 37', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Bahamankatu 8', country: 'FI' },
//   { name: 'Kiinteistö Oy Satomalmi', country: 'FI' },
//   { name: 'OP Osuuskunta', country: 'FI' },
//   { name: 'Kiinteistö Oy Pasilanraitio 9', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Fregatti Dygdenin kuja 5', country: 'FI' },
//   { name: 'Oy Hamburger Börs Ab', country: 'FI' },
//   { name: 'KONE Oyj', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Arabiankatu 4', country: 'FI' },
//   { name: 'Asunto Oy Espoon Uuno Kailaan katu 5', country: 'FI' },
//   { name: 'Kiinteistö Oy Seinäjoen Varastoteollisuus 9-10', country: 'FI' },
//   { name: 'Kiinteistö Oy Kumpulantie 11', country: 'FI' },
//   { name: 'Kiinteistö Oy Limingan Burger', country: 'FI' },
//   { name: 'Kiinteistö Oy Oulu Kirkkokatu 3', country: 'FI' },
//   { name: 'Asunto Oy Lappeenrannan Pikisaarenranta', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Aleksis Kiven katu 11', country: 'FI' },
//   { name: 'Kiinteistö Oy Loimaan Toriportti', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Koskikartano', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Keskisenkatu 4', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Iso Roobertinkatu 30', country: 'FI' },
//   { name: 'Kiinteistö Oy Taidetehtaankatu 4', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Innovation', country: 'FI' },
//   { name: 'Kiinteistö Oy Väritehtaankatu 4', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Martinlaakson Voitto', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Pääpostitalo', country: 'FI' },
//   { name: 'Asunto Oy Jyväskylän Kyllikinkatu 5', country: 'FI' },
//   { name: 'Kiinteistö Oy Riihimäen Merkurius', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Tikkurilantie 99', country: 'FI' },
//   { name: 'Kiinteistö Oy Satakansa', country: 'FI' },
//   { name: 'Kiinteistö Oy Säästötammela', country: 'FI' },
//   { name: 'Asunto Oy Espoon Onnenapila', country: 'FI' },
//   { name: 'Kiinteistö Oy Tripla Mall', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Kuuluttajankatu 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsinki Mannerheimintie 50', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Pakkalantie 27', country: 'FI' },
//   { name: 'Kiinteistö Oy Seinäjoen Säästökeskus', country: 'FI' },
//   { name: 'Kiinteistö Oy Ratalanpiha', country: 'FI' },
//   { name: 'Kiinteistö Oy Myyrmäen Burger', country: 'FI' },
//   { name: 'KOy Oulu Shopping Center', country: 'FI' },
//   { name: 'BurgerMarski Oy', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Vuoreksen Kotiranta', country: 'FI' },
//   { name: 'Kiinteistö Oy Varistontaso', country: 'FI' },
//   { name: 'Länsi-Suomen Osuuspankki', country: 'FI' },
//   { name: 'KOY Tampereen Monitoimiareena', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Pakkalanrinne 2', country: 'FI' },
//   { name: 'Chydenia Center Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Lönnrotinkatu 18', country: 'FI' },
//   { name: 'Asunto Oy Järvenpään Reki-Valko', country: 'FI' },
//   { name: 'Kiinteistö Oy Viinikankatu 49', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Ansatie 4', country: 'FI' },
//   { name: 'Inex Partners Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Kangasalan Mäkirinteentie 1', country: 'FI' },
//   { name: 'Padasjoen kunta', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Karavaanikuja 2', country: 'FI' },
//   { name: 'As Oy Fusion Helsinki KPO JKL', country: 'FI' },
//   { name: 'Kiinteistö Oy Kannaksenkatu 22', country: 'FI' },
//   { name: 'Kiinteistö Oy Turkismiehentie 8', country: 'FI' },
//   { name: 'Kiinteistö Oy Raision Luolasto', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Sitadelli 2', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Katariinankartano', country: 'FI' },
//   { name: 'Kiinteistö Oy Oulun Savottatie 56', country: 'FI' },
//   { name: 'Asunto Oy Turun Merimiehenkatu 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Lohjan Korjaamokuja 3-5', country: 'FI' },
//   { name: 'Asunto Oy Järvenpään Vilja', country: 'FI' },
//   { name: 'Kiinteistö Oy Eskolantie 1', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Jakomäenpolku 8', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Tarhurintie 6', country: 'FI' },
//   { name: 'Kiinteistö Oy F-Medi', country: 'FI' },
//   { name: 'Granlund Oy', country: 'FI' },
//   { name: 'Asunto Oy Lappeenrannan Sammonkatu 3-5 B', country: 'FI' },
//   { name: 'Kiinteistö Oy Jyväskylä Väinönkatu 5', country: 'FI' },
//   { name: 'Kiinteistö Oy Pieksämäen Burger', country: 'FI' },
//   { name: 'Kymenlaakson Jäte Oy', country: 'FI' },
//   { name: 'Itä-Suomen yliopisto', country: 'FI' },
//   { name: 'Kiinteistö Oy Tapiola Garden', country: 'FI' },
//   { name: 'Valkeakosken kaupunki', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Linjatie 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Olarintörmä', country: 'FI' },
//   { name: 'Arkkitehtuuri- ja maisemasuunnittelu NYMAN & RISTIMÄKI Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaankosken Talliosake 2', country: 'FI' },
//   { name: 'YH-Priimus Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Porttisuontie 7', country: 'FI' },
//   { name: 'Inarin kunta', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Tikkurilantie 146', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Tuulensuunkuja 3', country: 'FI' },
//   { name: 'Asunto Oy Kauniaisten Asematie 10', country: 'FI' },
//   { name: 'Caverion Oyj', country: 'FI' },
//   { name: 'Asunto Oy Joensuun Kirkkokatu 2', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Välimerenkatu 10', country: 'FI' },
//   { name: 'Oriveden kaupunki', country: 'FI' },
//   { name: 'Kiinteistö Oy Porin Mikkolantie 16', country: 'FI' },
//   { name: 'Asunto Oy Lahden Vanhanladonkatu 2', country: 'FI' },
//   { name: 'Enpros Oy', country: 'FI' },
//   { name: 'Forssan LVI-Valmiste Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Tampereen Leinolankatu 122', country: 'FI' },
//   { name: 'Asunto Oy Turun Kirstinpuiston Koivu', country: 'FI' },
//   { name: 'MJ-Koneistus Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Bulevardin Kiltakellari', country: 'FI' },
//   { name: 'Asunto Oy Tampereen Vihilahdenkatu 16', country: 'FI' },
//   { name: 'Konneveden kunta', country: 'FI' },
//   { name: 'Kiinteistö Oy Tuusulan Uusi Mutka', country: 'FI' },
//   { name: 'Carrols Kiinteistöt Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Lohikoskenkulma', country: 'FI' },
//   { name: 'Kiinteistö Oy Käsityöläiskatu 18', country: 'FI' },
//   { name: 'Asunto Oy Ylöjärven Sepänharjuntie 3 ja 6 ja 8', country: 'FI' },
//   { name: 'Asunto Oy Espoon Valkeakuulas', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Piccolo', country: 'FI' },
//   { name: 'Kiinteistö Oy Tuusulan Vanha Tuusulantie 198', country: 'FI' },
//   { name: 'Fastighets Ab St Karins Asessorsgatan', country: 'FI' },
//   { name: 'Asunto Oy Espoon Pyölinpuisto', country: 'FI' },
//   { name: 'Ainiovaaran Kiinteistöt Oy', country: 'FI' },
//   { name: 'Kiint. Oy Taivaskero 2', country: 'FI' },
//   { name: 'Rälssitilankujan Pysäköinti Oy', country: 'FI' },
//   { name: 'Asunto Oy Järvenpään Pajalantie 23 F', country: 'FI' },
//   { name: 'Kiinteistö Oy Uusi Paino', country: 'FI' },
//   { name: 'C plus Bidco 28 Oy', country: 'FI' },
//   { name: 'Asunto Oy Naantalin Myllynkiventie 1 A', country: 'FI' },
//   { name: 'Orimattilan Vesi Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Jyväskylän Mattilanniemi 6', country: 'FI' },
//   { name: 'Kiinteistö Oy Porin Asema-aukio', country: 'FI' },
//   { name: 'Lappeenrannan seudun opiskelija-asuntosäätiö sr', country: 'FI' },
//   { name: 'Kiinteistö Oy Hämeenlinnan Sibeliuksenkatu 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Raahen Laivurinkatu 26', country: 'FI' },
//   { name: 'As Oy Fusion Helsinki LH', country: 'FI' },
//   { name: 'Asunto Oy Hämeenlinnan Kajakulma', country: 'FI' },
//   { name: 'Koy Espoon Puumiehenkuja 2', country: 'FI' },
//   { name: 'Asunto Oy Kuopion Kelkkailijantie 4', country: 'FI' },
//   { name: 'Kiinteistö Oy Pirkkalan Myllyhaantie', country: 'FI' },
//   { name: 'Asunto Oy Espoon Nihtitupa', country: 'FI' },
//   { name: 'Kiinteistö Oy Eurocity', country: 'FI' },
//   { name: 'Kiinteistö Oy Seinäjoen Marttilankulma', country: 'FI' },
//   { name: 'Kiinteistö Oy Porin Koekatu 13', country: 'FI' },
//   { name: 'Asunto Oy Kuopion Haapaniemenkatu 13', country: 'FI' },
//   { name: 'Kiinteistö Oy Iisalmen Eteläntie 4', country: 'FI' },
//   { name: 'Asunto Oy Järvenpään Alhotie 19', country: 'FI' },
//   { name: 'Asunto Oy Espoon Poiju', country: 'FI' },
//   { name: 'Jyväskylän Kassatalo Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Espoon Suomalaistentie 5', country: 'FI' },
//   { name: 'Teknologian tutkimuskeskus VTT Oy', country: 'FI' },
//   { name: 'Asunto Oy Espoon Perho', country: 'FI' },
//   { name: 'Kiinteistö Oy Espoon Kutsuntatie 5', country: 'FI' },
//   { name: 'Asunto Oy Turun Kiri', country: 'FI' },
//   { name: 'Kiinteistö-oy Rekipellonpuisto 1', country: 'FI' },
//   { name: 'Asunto Oy Verkkotie 3', country: 'FI' },
//   { name: 'Kiinteistö Oy Vantaan Väritehtaankatu 8 A', country: 'FI' },
//   { name: 'Asunto Oy Helsingin Tilketori 2', country: 'FI' },
//   { name: 'Kiinteistö Oy Espoon Kaskivuorenkuja 3', country: 'FI' },
//   { name: 'Shoe House Oy', country: 'FI' },
//   { name: 'Kiinteistö Oy Quartetton Basso', country: 'FI' },
//   { name: 'Kiinteistö Oy Tullimiehentie 2', country: 'FI' },
//   { name: 'Oy Mikonlinna Ab', country: 'FI' },
//   { name: 'Asunto Oy Lahden Saimaankatu 60 a', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Neilikkatie 4 A-F', country: 'FI' },
//   { name: 'Asunto Oy Niittykallion Graniitti, Espoo', country: 'FI' },
//   { name: 'Trio-keittiöt Oy', country: 'FI' },
//   { name: 'Verohallinto', country: 'FI' },
//   { name: 'Asunto Oy Salamankulma', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Tattariharjuntie 33', country: 'FI' },
//   { name: 'Asunto Oy Espoon Henttaan Puistokatu 4 A-B', country: 'FI' },
//   { name: 'Asunto Oy Sipoon Niitty', country: 'FI' },
//   { name: 'Oma Hämeen tukipalvelut Oy', country: 'FI' },
//   { name: 'Kiint. Oy Helsingin Tapulikaupungintie 13', country: 'FI' },
//   { name: 'Sodankylän kunta', country: 'FI' },
//   { name: 'Kiinteistö Oy Helsingin Takomotie 1-3', country: 'FI' },
//   { name: 'Työtehoseura ry, ruotsiksi Arbetseffektivitetsföreningen rf', country: 'FI' },
//   { name: 'Nurmon Aurinko Oy', country: 'FI' },
//   { name: 'Asunto Oy Vantaan Valurauta', country: 'FI' },
//   { name: 'DNA Oyj', country: 'FI' },
//   { name: 'Asunto Oy Lotanpuisto Espoo', country: 'FI' },
//   { name: 'AF CHAPE', country: 'FR' },
//   { name: 'FM180 LTD', country: 'GB' },
//   { name: 'KJF TYRE SERVICES LIMITED', country: 'IE' },
//   { name: 'Raq Na Rock\'s ehf.', country: 'IS' },
//   { name: 'Islandsbanki hf.', country: 'IS' },
//   { name: 'Isavia ohf.', country: 'IS' },
//   { name: 'CAMPBELL PAUL GERARD', country: 'IT' },
//   { name: 'GLOBAL BIM INC.', country: 'JP' },
//   { name: 'VASTINT LITHUANIA, UAB', country: 'LT' },
//   { name: 'KOWAC S.à r.l.', country: 'LU' },
//   { name: 'Vastint Latvia SIA', country: 'LV' },
//   { name: 'Vastint UK B.V.', country: 'NL' },
//   { name: 'Selbu Byggtre AS', country: 'NO' },
//   { name: 'Egersund Bygg og Tomteutvikling AS', country: 'NO' },
//   { name: 'Kjell Vegard Nysted', country: 'NO' },
//   { name: 'Himberg Vedlikehold AS', country: 'NO' },
//   { name: 'Gofoten Salong Mona Olsen', country: 'NO' },
//   { name: 'Bekken Vvs og Rådgivning AS', country: 'NO' },
//   { name: 'Trine Hauge-Nymoen', country: 'NO' },
//   { name: 'Gossip Nina Thorsbye', country: 'NO' },
//   { name: 'Idungården Fotklinikk AS', country: 'NO' },
//   { name: 'Rørleggertjenester AS', country: 'NO' },
//   { name: 'Mv Snekkertjenester AS', country: 'NO' },
//   { name: 'Kjos Fysioterapi', country: 'NO' },
//   { name: 'Skin Wise AS', country: 'NO' },
//   { name: 'Åndalsnes Fysioterapi AS', country: 'NO' },
//   { name: 'Nordhavn Bygg AS', country: 'NO' },
//   { name: 'Hn Byggservice AS', country: 'NO' },
//   { name: 'Ambassaden Fysikalske AS', country: 'NO' },
//   { name: 'Bygg Investment AS', country: 'NO' },
//   { name: 'Fysioterapeut Marit Svenning Berg', country: 'NO' },
//   { name: 'Din Rørlegger Fosen AS', country: 'NO' },
//   { name: 'Per A Paulsen AS', country: 'NO' },
//   { name: 'G. Reiakvam, Rør og Stål', country: 'NO' },
//   { name: 'Ar-Ing AS Skjervøy', country: 'NO' },
//   { name: 'Bryn Psykologbistand', country: 'NO' },
//   { name: 'Ps-Hårdesign AS', country: 'NO' },
//   { name: 'Le Skin AS', country: 'NO' },
//   { name: 'Hårfine Bønder Hos Monsrud på Jømna', country: 'NO' },
//   { name: 'Svepstad Olav H', country: 'NO' },
//   { name: 'Tømrer Leif Inge Dokken AS', country: 'NO' },
//   { name: 'Heimlund Bygg AS', country: 'NO' },
//   { name: 'Legehuset AS', country: 'NO' },
//   { name: 'Rakels Fotklinikk V/Rakel Berge', country: 'NO' },
//   { name: 'Måsankroken AS', country: 'NO' },
//   { name: 'Bygg Pro AS', country: 'NO' },
//   { name: 'Kalbakkenklinikken Fysikalske og Kiropraktor AS', country: 'NO' },
//   { name: 'P.vasshaug Bygg AS', country: 'NO' },
//   { name: 'Dørmænen & Eide AS', country: 'NO' },
//   { name: 'Fryd Frisører AS', country: 'NO' },
//   { name: 'Arkitektkontoret Eik AS', country: 'NO' },
//   { name: 'Stiftelsen Bo Et Sted', country: 'NO' },
//   { name: 'Lege Selvinaz Tuncer', country: 'NO' },
//   { name: '3t Trening AS', country: 'NO' },
//   { name: 'Nardobakken 3 AS', country: 'NO' },
//   { name: 'Vb Rør & Handverk Service AS', country: 'NO' },
//   { name: 'Nordnorsk Byggekontroll AS', country: 'NO' },
//   { name: 'Smestad Legesenter AS', country: 'NO' },
//   { name: 'Studi O Intercoiffure AS', country: 'NO' },
//   { name: 'Tante Grønn Vigdis Olsen Høyer', country: 'NO' },
//   { name: 'T Holmeide & Sønner AS Entreprenørforretning', country: 'NO' },
//   { name: 'Siv ing Arne Vaslag AS', country: 'NO' },
//   { name: 'Eikland Bygg AS', country: 'NO' },
//   { name: 'Iris Dame og Herrefrisør AS', country: 'NO' },
//   { name: 'Lars Haakanes', country: 'NO' },
//   { name: 'Bekkjorden og Nysæther Bygg AS', country: 'NO' },
//   { name: 'Servicetjenester Alfredsen', country: 'NO' },
//   { name: 'Hjertespesialist Erlend g Singsaas AS', country: 'NO' },
//   { name: 'Romriss AS', country: 'NO' },
//   { name: 'Heinsen & Agger Aps Norsk Avdeling Av Utenlandsk Foretak', country: 'NO' },
//   { name: 'Sentrum-Legekontor ANS', country: 'NO' },
//   { name: 'Ørland Fysioterapi AS', country: 'NO' },
//   { name: 'Byggmeister Langeteig & Volldal AS', country: 'NO' },
//   { name: 'Studio C AS', country: 'NO' },
//   { name: 'Hannes Helsoformstudio Hanne Vangen', country: 'NO' },
//   { name: 'Murmester Nilsen AS', country: 'NO' },
//   { name: 'Hcd Gamlebyen AS', country: 'NO' },
//   { name: 'Sign Consult Norway AS', country: 'NO' },
//   { name: 'Knut Syver Frodahl', country: 'NO' },
//   { name: 'Hetland Rørleggerbedrift AS', country: 'NO' },
//   { name: 'Klinikk Bølgen AS', country: 'NO' },
//   { name: 'Sperre Air Power AS', country: 'NO' },
//   { name: 'Hal Arkitekter AS', country: 'NO' },
//   { name: 'Odd Arne Skårerverket AS', country: 'NO' },
//   { name: 'Byggmester Brix Bygg AS', country: 'NO' },
//   { name: 'Ecosol AS', country: 'NO' },
//   { name: 'Krogset Bygg AS', country: 'NO' },
//   { name: 'Sfk Graving AS', country: 'NO' },
//   { name: 'Josephines Stiftelse', country: 'NO' },
//   { name: 'Ski Naprapatklinikk Lerskau', country: 'NO' },
//   { name: 'Terapeut Ingvill Nilssen', country: 'NO' },
//   { name: 'Deloitte AS', country: 'NO' },
//   { name: 'Riasskinbodycare Ria Sapak', country: 'NO' },
//   { name: 'Oslo Kommune Eiendoms- og Byfornyelsesetaten', country: 'NO' },
//   { name: 'Hans Petter Tangen', country: 'NO' },
//   { name: 'Klokkerbakken Fysio- og Manuellterapi AS', country: 'NO' },
//   { name: 'Novamind AS', country: 'NO' },
//   { name: 'Wien Johan', country: 'NO' },
//   { name: '123tak AS', country: 'NO' },
//   { name: 'Harestua Eiendom AS', country: 'NO' },
//   { name: 'Gullbust Langfjord', country: 'NO' },
//   { name: 'Entra Service AS', country: 'NO' },
//   { name: 'Landsnes Bygg AS', country: 'NO' },
//   { name: 'Tømrer Inge Moen', country: 'NO' },
//   { name: 'Pedersen Rørservice AS', country: 'NO' },
//   { name: 'Rambøll Norge AS avd Alta', country: 'NO' },
//   { name: 'Sannes Fotterapi AS', country: 'NO' },
//   { name: 'Hemsedal Maler & Gulvsliperi Odd Harald Roteigen', country: 'NO' },
//   { name: 'Mack Øst AS', country: 'NO' },
//   { name: 'Lia Fysioterapi og Trening', country: 'NO' },
//   { name: 'Lie Vvs AS', country: 'NO' },
//   { name: 'Skansen Næringspark AS', country: 'NO' },
//   { name: 'Ertenvåg Bygg og Maskin AS', country: 'NO' },
//   { name: 'Måløy Helse og Kiropraktikk AS', country: 'NO' },
//   { name: 'Marit Litlabø', country: 'NO' },
//   { name: 'Ullensaker Ventilasjon AS', country: 'NO' },
//   { name: 'Unicare Nord-Norge AS', country: 'NO' },
//   { name: 'Sørreisa Tøy & Bøy AS', country: 'NO' },
//   { name: 'D&d Construction AS', country: 'NO' },
//   { name: 'Sea-Service AS', country: 'NO' },
//   { name: 'Bjelland AS', country: 'NO' },
//   { name: 'Gro Anitas Fotklinikk Gro Anita Sollien', country: 'NO' },
//   { name: 'Naprapat Fredrik Akre Skjærstad', country: 'NO' },
//   { name: 'Service og Vedlikehold AS', country: 'NO' },
//   { name: 'Rørlegger 1 Bergen AS', country: 'NO' },
//   { name: 'Rm Byggfornying AS', country: 'NO' },
//   { name: 'Hopen Muskelterapi', country: 'NO' },
//   { name: 'Blåmann Bygg AS', country: 'NO' },
//   { name: 'Vika Montering AS', country: 'NO' },
//   { name: 'The Friendly Plate - Kristen Moss', country: 'NO' },
//   { name: 'Follo Boligtakst AS', country: 'NO' },
//   { name: 'Sivilingeniørene Stensaker AS', country: 'NO' },
//   { name: 'Hedmark Elementmontasje AS', country: 'NO' },
//   { name: 'Fg Partner AS', country: 'NO' },
//   { name: 'Vb Rørservice Vvs AS', country: 'NO' },
//   { name: 'Eivi Kosmetiske AS', country: 'NO' },
//   { name: 'Byggverden AS', country: 'NO' },
//   { name: 'Alnabrukvartalet AS', country: 'NO' },
//   { name: 'Arne Andresen AS', country: 'NO' },
//   { name: 'Fotterapi Drammen Margrethe Irene Liseth', country: 'NO' },
//   { name: 'Marte Solem', country: 'NO' },
//   { name: 'Rehabiliteringssenteret Air AS', country: 'NO' },
//   { name: 'Østfold Vvs AS', country: 'NO' },
//   { name: 'Toyota Sulland Kongsvinger AS', country: 'NO' },
//   { name: 'Bergen Biopati - Biopat Solveig Borsholm', country: 'NO' },
//   { name: 'Lube-On AS', country: 'NO' },
//   { name: 'Korpeveien Legeklinikk AS', country: 'NO' },
//   { name: 'Råholt Fysioterapi AS', country: 'NO' },
//   { name: 'Ovnsmontering AS', country: 'NO' },
//   { name: 'Eidfjord Kommune', country: 'NO' },
//   { name: 'Strømsgard AS', country: 'NO' },
//   { name: 'Sp Sprinkler AS', country: 'NO' },
//   { name: 'K3 Kiropraktorklinikk AS', country: 'NO' },
//   { name: 'Mjøs Kirurgene Lege og Spesialistsenter AS', country: 'NO' },
//   { name: 'Kjetils Fotklinikk Kjetil Andre Andreassen', country: 'NO' },
//   { name: 'Fotterapeuten Inger Marie Finne', country: 'NO' },
//   { name: 'Bygn Ing Arne Øvrid Rådgivende Ingeniørfirma', country: 'NO' },
//   { name: 'Sartor Bygg AS', country: 'NO' },
//   { name: 'Smørstein Osteopati', country: 'NO' },
//   { name: 'AS Arkitektkontoret 4 B', country: 'NO' },
//   { name: 'The Beauty Nest AS', country: 'NO' },
//   { name: 'Trapani AS', country: 'NO' },
//   { name: 'Brogaten Fysioterapi AS', country: 'NO' },
//   { name: 'Trygg Rør og Totalbad AS', country: 'NO' },
//   { name: 'Kvernmo AS', country: 'NO' },
//   { name: 'Fagerheim Bolig AS', country: 'NO' },
//   { name: 'Diagen Bygg AS', country: 'NO' },
//   { name: 'Varmbo Røros Entreprenør AS', country: 'NO' },
//   { name: 'Sortland Kommune / Suorttá Souhkan', country: 'NO' },
//   { name: 'Naprapat Trine Jørgensen', country: 'NO' },
//   { name: 'M.j. Michaelsen Norge AS', country: 'NO' },
//   { name: 'Asker Osteopatiske Klinikk AS', country: 'NO' },
//   { name: 'Olaf E Eriksen AS Entreprenørforretning', country: 'NO' },
//   { name: 'Frid Cosmetics AS', country: 'NO' },
//   { name: 'Østavind Arkitekter AS', country: 'NO' },
//   { name: 'Byggentreprenør Halden AS', country: 'NO' },
//   { name: 'Lund Asker AS', country: 'NO' },
//   { name: 'Byggmester Knut Iversen', country: 'NO' },
//   { name: 'Valnesfjord Fysiopraksis Elisabeth Haugland', country: 'NO' },
//   { name: 'M.johansen AS', country: 'NO' },
//   { name: 'Sigurd Diepens Fysioterapi', country: 'NO' },
//   { name: 'Nl Arkitektur AS', country: 'NO' },
//   { name: 'Ole Tveit Transport AS', country: 'NO' },
//   { name: 'Prosjektgruppen AS', country: 'NO' },
//   { name: 'Hellvik Hus Kjededrift AS', country: 'NO' },
//   { name: 'Tindeaktiv Johansen', country: 'NO' },
//   { name: 'Lier Kommune', country: 'NO' },
//   { name: 'Remedy Frisør AS', country: 'NO' },
//   { name: 'Vestviken Betong & Tre AS', country: 'NO' },
//   { name: 'Studentsamskipnaden i Volda', country: 'NO' },
//   { name: 'Muntre AS', country: 'NO' },
//   { name: 'Kålås Bygg AS', country: 'NO' },
//   { name: 'Vårheim Jern & Motor AS', country: 'NO' },
//   { name: 'Novaform Haugesund AS', country: 'NO' },
//   { name: 'Lillestrøm Rørservice AS', country: 'NO' },
//   { name: 'Cfa Rørleggerbedrift AS', country: 'NO' },
//   { name: 'Team Diversity AS', country: 'NO' },
//   { name: 'Markveien Legesenter AS', country: 'NO' },
//   { name: 'Lise Fugleviks Velværesenter', country: 'NO' },
//   { name: 'Fysioterapeut Arne Mikkelsen', country: 'NO' },
//   { name: 'Theis Huldt-Nystrøm AS', country: 'NO' },
//   { name: 'Fredrikshald Fysioterapi AS', country: 'NO' },
//   { name: 'g Thue Håndlafting og Sagbruk', country: 'NO' },
//   { name: 'Rørleggermester Arve Nilsen AS', country: 'NO' },
//   { name: 'Glød Hudklinikk AS', country: 'NO' },
//   { name: 'Totalentreprenør AS', country: 'NO' },
//   { name: 'Trondheim Rørservice AS', country: 'NO' },
//   { name: 'Navaren Analyse AS', country: 'NO' },
//   { name: 'Mentora Solucia AS', country: 'NO' },
//   { name: 'Runar Olav Sletten Bjøberg', country: 'NO' },
//   { name: 'Fotdamene AS', country: 'NO' },
//   { name: 'Gjøvik Boligstiftelse', country: 'NO' },
//   { name: 'Lende AS', country: 'NO' },
//   { name: 'Berland Bygg AS', country: 'NO' },
//   { name: 'Storgata 10 B Oslo AS', country: 'NO' },
//   { name: 'Grønn Vvs AS', country: 'NO' },
//   { name: 'Foldal Rør AS', country: 'NO' },
//   { name: 'Giardini AS', country: 'NO' },
//   { name: 'Hos Hilde Fot, Negl og Spraytan Klinikk Hilde Tilrem', country: 'NO' },
//   { name: 'Helsehuset Stokke AS', country: 'NO' },
//   { name: 'Nordstål AS', country: 'NO' },
//   { name: 'Bi Bygg AS', country: 'NO' },
//   { name: 'Byggmester Staer AS', country: 'NO' },
//   { name: 'Bø Legesenter', country: 'NO' },
//   { name: 'Flekkefjordsklinikken AS', country: 'NO' },
//   { name: 'K-Frisør Kari Lie Rolfsen', country: 'NO' },
//   { name: 'Solum Legesenter DA', country: 'NO' },
//   { name: 'Børø Byggservice AS', country: 'NO' },
//   { name: 'Stenberg & Emilsen AS', country: 'NO' },
//   { name: 'Erv Teknikk Tjørves AS', country: 'NO' },
//   { name: 'Bare Føtter Mette Berg Vigdal', country: 'NO' },
//   { name: 'Kosmetisk Dermatologisk Sykepleier Linn Røste Moe AS', country: 'NO' },
//   { name: 'Knapstad Fysioterapi Lambertus L M Nieuwenhuijs', country: 'NO' },
//   { name: 'Hm Blikk AS', country: 'NO' },
//   { name: 'Norgips Norge AS', country: 'NO' },
//   { name: 'Magne Hope AS Entreprenørforretning', country: 'NO' },
//   { name: 'Kr Stensrud & Søn AS', country: 'NO' },
//   { name: 'Balanse Hus AS', country: 'NO' },
//   { name: 'Emil Olsen Elektro AS', country: 'NO' },
//   { name: 'Wenches Terapi Wenche Margrethe Holløkken', country: 'NO' },
//   { name: 'Kristines Hud- og Fotklinikk AS', country: 'NO' },
//   { name: 'Karlsen Powerstation', country: 'NO' },
//   { name: 'Tran Vvs AS', country: 'NO' },
//   { name: 'Pigment AS', country: 'NO' },
//   { name: 'Sonshus AS', country: 'NO' },
//   { name: 'Akupunktur og Helse Nora Bratli', country: 'NO' },
//   { name: 'Total Teknikk AS', country: 'NO' },
//   { name: 'Ovnsmontøren AS', country: 'NO' },
//   { name: 'Julsrudgården AS', country: 'NO' },
//   { name: 'Maskinentreprenør Kristian Kristiansen AS', country: 'NO' },
//   { name: 'AS Bøndernes Hus', country: 'NO' },
//   { name: 'Igniva AS', country: 'NO' },
//   { name: 'Hammerfest Fysikalske AS', country: 'NO' },
//   { name: 'Thorbjørnsen Rør AS', country: 'NO' },
//   { name: 'Karma Frisør & Velvære AS', country: 'NO' },
//   { name: 'Øyens Byggfirma AS', country: 'NO' },
//   { name: 'Woodworks AS', country: 'NO' },
//   { name: 'Kristiansen og Nilsen AS', country: 'NO' },
//   { name: 'Nordlysbyen Eiendom AS', country: 'NO' },
//   { name: 'Tempia AS', country: 'NO' },
//   { name: 'Sørfold Kommune', country: 'NO' },
//   { name: 'Norsktech AS', country: 'NO' },
//   { name: 'Vakker Betong Entreprenør AS', country: 'NO' },
//   { name: 'Pål Dalhaug AS', country: 'NO' },
//   { name: 'Fana Gynekologipraksis AS', country: 'NO' },
//   { name: 'Mesterlandskap AS', country: 'NO' },
//   { name: 'Fagskolen Innlandet', country: 'NO' },
//   { name: 'Gjellebekkstubben 12 AS', country: 'NO' },
//   { name: 'Lege Jarle Flaatten AS', country: 'NO' },
//   { name: 'Mesnali Fotklinikk Tordis Ruud', country: 'NO' },
//   { name: 'Andenæsgårdene Bærum AS', country: 'NO' },
//   { name: 'Karl Johans Gate 33 AS', country: 'NO' },
//   { name: 'House Of Curls AS', country: 'NO' },
//   { name: 'Simen Boretti', country: 'NO' },
//   { name: 'Skin Essence Hamar AS', country: 'NO' },
//   { name: 'Urban Reuse Norway AS', country: 'NO' },
//   { name: 'Klinikk Sagene AS', country: 'NO' },
//   { name: 'Sundvor Vvs AS', country: 'NO' },
//   { name: 'Coloss Bygg AS', country: 'NO' },
//   { name: 'på Go Fot Med Kroppen Karen Inger Grøsfjeld', country: 'NO' },
//   { name: 'Malercompagniet Oslo AS', country: 'NO' },
//   { name: 'Byggmester De Lange og Sørensen AS', country: 'NO' },
//   { name: 'Romeo & Julie Frisør AS', country: 'NO' },
//   { name: 'Nordahl & Sønn AS', country: 'NO' },
//   { name: 'Alver Hjort Lars Øyvind Hillestad', country: 'NO' },
//   { name: 'Kirkebakken Fotterapi Mariann Bøe', country: 'NO' },
//   { name: 'Pro Invenia AS', country: 'NO' },
//   { name: 'Optimal Prestasjon AS', country: 'NO' },
//   { name: 'Sentrum Legesenter DA', country: 'NO' },
//   { name: 'Alvim Entreprenør AS', country: 'NO' },
//   { name: 'Birthe Milson Designconcepts AS', country: 'NO' },
//   { name: 'Rørspesialist 1 AS', country: 'NO' },
//   { name: 'Lahaug AS', country: 'NO' },
//   { name: 'Byggmester Ove Fiske AS', country: 'NO' },
//   { name: 'Løhre Vvs AS', country: 'NO' },
//   { name: 'Doris M Fogstad', country: 'NO' },
//   { name: 'Asker Sentrum Akupunktur Anne-Gro Hansen Døving', country: 'NO' },
//   { name: 'Fysioterapeut Ingrid Kvendset Ulset', country: 'NO' },
//   { name: 'Hilde Viland Nevrorefleksologi', country: 'NO' },
//   { name: 'Eos Rør AS', country: 'NO' },
//   { name: 'Lotus Klinikk AS', country: 'NO' },
//   { name: 'High North Management AS', country: 'NO' },
//   { name: 'Hsr Byggeservice AS', country: 'NO' },
//   { name: 'Top Shelf AS', country: 'NO' },
//   { name: 'Godøy Bygg AS', country: 'NO' },
//   { name: 'Therese Joensen Fotklinikk', country: 'NO' },
//   { name: 'Warrenbygg Nikodem Wawrzonkowski', country: 'NO' },
//   { name: 'Kråkerøy Hudhelse Kosmetisk Dermatologisk Spl Marianne Bruu Ottesen', country: 'NO' },
//   { name: 'Frisørstua - Inger Tollefsen', country: 'NO' },
//   { name: 'Wintec AS', country: 'NO' },
//   { name: 'Billingstadsletta 26 AS', country: 'NO' },
//   { name: 'Manuellterapeut Raymond Karlsen', country: 'NO' },
//   { name: 'Akupunktur Med Mer Vibeke Klev', country: 'NO' },
//   { name: 'Terje Søvik', country: 'NO' },
//   { name: 'Nordseter Legekontor AS', country: 'NO' },
//   { name: 'Astma og Allergisenteret AS', country: 'NO' },
//   { name: 'Icon Skin Clinic AS', country: 'NO' },
//   { name: 'Fet Legesenter AS', country: 'NO' },
//   { name: 'San Førstehjelp AS', country: 'NO' },
//   { name: 'Bech Dame- & Herrefrisør AS', country: 'NO' },
//   { name: 'Turistua Drift AS', country: 'NO' },
//   { name: 'Sandefjord Øre-Nese-Hals AS', country: 'NO' },
//   { name: 'Arendal Hudklinikk AS', country: 'NO' },
//   { name: 'Tht Terapi AS', country: 'NO' },
//   { name: 'Andy Thiem Psykologpraksis', country: 'NO' },
//   { name: 'Fredrikstad Gass & Vvs AS', country: 'NO' },
//   { name: 'Eiwa AS', country: 'NO' },
//   { name: 'Zimm Arkitekter AS', country: 'NO' },
//   { name: 'Akupunktør Lise Beate Nielsen', country: 'NO' },
//   { name: 'Rokderm AS', country: 'NO' },
//   { name: 'Børge Leknes', country: 'NO' },
//   { name: 'Fossum og Sandum AS', country: 'NO' },
//   { name: 'Byggmester Benjamin Grytnes AS', country: 'NO' },
//   { name: 'Marits Fotklinikk Marit Lyseng', country: 'NO' },
//   { name: 'Sira Kvina Kraftselskap', country: 'NO' },
//   { name: 'Bygg & IT Consult AS', country: 'NO' },
//   { name: 'Optimal Bygg & Eiendom AS', country: 'NO' },
//   { name: 'F. Sæthereng', country: 'NO' },
//   { name: 'Mad AS', country: 'NO' },
//   { name: 'St.olav Helseklinikk AS', country: 'NO' },
//   { name: 'Fugleåsen 6 AS', country: 'NO' },
//   { name: 'Toyota Bilia AS avd Verksted Levanger', country: 'NO' },
//   { name: 'Jan Novak', country: 'NO' },
//   { name: 'Correct Bygg AS', country: 'NO' },
//   { name: 'Ragnhild Marie Raabe Hegge', country: 'NO' },
//   { name: 'Rana Fysikalske Institutt for Manuell Terapi ANS', country: 'NO' },
//   { name: 'Teppesalongen AS', country: 'NO' },
//   { name: 'Bygg & Prosjekt Service AS', country: 'NO' },
//   { name: 'Trondheim Spektrum Eiendom AS', country: 'NO' },
//   { name: 'Viken Kjøleservice Per-Emil Hellgren', country: 'NO' },
//   { name: 'Clinique Effect AS', country: 'NO' },
//   { name: 'Hege Dahl Stensaas', country: 'NO' },
//   { name: 'Bryggen Eiendom Tromsø AS', country: 'NO' },
//   { name: 'Paulsberg Fysikalske Institutt', country: 'NO' },
//   { name: 'Alta Bedriftsmassasje AS', country: 'NO' },
//   { name: 'Hegnar Hotell AS', country: 'NO' },
//   { name: 'Owl AS', country: 'NO' },
//   { name: 'Johan Skeie AS', country: 'NO' },
//   { name: 'Kiropraktor Vegard M Tufte', country: 'NO' },
//   { name: 'Stortorvet 1-3 AS', country: 'NO' },
//   { name: 'Eintveit Bygg AS', country: 'NO' },
//   { name: 'Berghoff - Åsvegen Frisær', country: 'NO' },
//   { name: 'Pro Totalbygg AS', country: 'NO' },
//   { name: 'Sokna Vvs Nuf', country: 'NO' },
//   { name: 'Rune Talberg Rørlegger AS', country: 'NO' },
//   { name: 'Fotterapeut Lorentzen AS', country: 'NO' },
//   { name: 'Boxly AS', country: 'NO' },
//   { name: 'Spero Invest AS', country: 'NO' },
//   { name: 'Tretten Byggservice AS', country: 'NO' },
//   { name: 'Hansen Rørlegger Service AS', country: 'NO' },
//   { name: 'Østmarka Legekontor AS', country: 'NO' },
//   { name: 'Slagen Fotterapi Lene Osmundsen', country: 'NO' },
//   { name: 'Psykologspesialist Cecilie Abelsen Grønnevik AS', country: 'NO' },
//   { name: 'Vas Bygg AS', country: 'NO' },
//   { name: 'Byggeledelse Norge AS', country: 'NO' },
//   { name: 'Unik Klinikk AS', country: 'NO' },
//   { name: 'Orstad Rør AS', country: 'NO' },
//   { name: 'Tynset Kommune', country: 'NO' },
//   { name: 'Arild Teigland Gjerstad', country: 'NO' },
//   { name: 'Høgnes Laft og Restaurering', country: 'NO' },
//   { name: 'Norbygg AS', country: 'NO' },
//   { name: 'Lagbygg AS', country: 'NO' },
//   { name: 'Senses Spa AS', country: 'NO' },
//   { name: 'Jarlsberg Bygg AS', country: 'NO' },
//   { name: 'Beha Bygg AS', country: 'NO' },
//   { name: 'Murern Innlandet AS', country: 'NO' },
//   { name: 'Salong Kreativ V/Kirsti Røste', country: 'NO' },
//   { name: 'Hunter Frisør AS', country: 'NO' },
//   { name: 'Aelnis Fotterapi Aelni Moontika Stavnås', country: 'NO' },
//   { name: 'Østfold Musikk AS', country: 'NO' },
//   { name: 'Kristines Gofot AS', country: 'NO' },
//   { name: 'Vindu Entreprenøren AS', country: 'NO' },
//   { name: 'Michael Evenrød', country: 'NO' },
//   { name: 'Briis Arkitektur AS', country: 'NO' },
//   { name: 'Laukvik Bygg og Anlegg AS', country: 'NO' },
//   { name: 'Insenti AS', country: 'NO' },
//   { name: 'Rørlegger R Nigardsøy AS', country: 'NO' },
//   { name: 'Vvs Kompaniet AS', country: 'NO' },
//   { name: 'Lykken Byggconsult AS', country: 'NO' },
//   { name: 'Stensrud Multiservice AS', country: 'NO' },
//   { name: 'C Spesialist AS', country: 'NO' },
//   { name: 'Lege Coliba', country: 'NO' },
//   { name: 'Diba Kosmed AS', country: 'NO' },
//   { name: 'Sør-Varanger Kommune', country: 'NO' },
//   { name: 'Nbm Bygg AS', country: 'NO' },
//   { name: 'Sand Fysioterapi Nils Borger Kvisgaard', country: 'NO' },
//   { name: 'Geir Pedersen', country: 'NO' },
//   { name: 'Riekeles Vik AS', country: 'NO' },
//   { name: 'Veggsystemer AS', country: 'NO' },
//   { name: 'Nordlys Fotterapi AS', country: 'NO' },
//   { name: 'Troll Klipp AS', country: 'NO' },
//   { name: 'Melgård Psykologtjeneste AS', country: 'NO' },
//   { name: 'Mable AS', country: 'NO' },
//   { name: 'Lege Diana Nuri', country: 'NO' },
//   { name: 'Vn Medical AS', country: 'NO' },
//   { name: 'Synnøve Bjørkhaugs Fysioterapi', country: 'NO' },
//   { name: 'Procon Rådgivende Ingeniører AS', country: 'NO' },
//   { name: 'Gaus Consult AS', country: 'NO' },
//   { name: 'Hemsedal Rørservice AS', country: 'NO' },
//   { name: 'Øyehelseklinikken AS', country: 'NO' },
//   { name: 'Frafjord Rør AS', country: 'NO' },
//   { name: 'Vårveien Rørleggerservice AS', country: 'NO' },
//   { name: 'Bjørn Aarø', country: 'NO' },
//   { name: 'Golf Sigbjørn', country: 'NO' },
//   { name: 'Liv Irenes Akupunktur og Massasjeterapi Liv Irene Lund Høgvoll', country: 'NO' },
//   { name: 'Fotterapeuten Elisabeth Martila', country: 'NO' },
//   { name: 'Tgk Bygg AS', country: 'NO' },
//   { name: 'M2 Redesign AS', country: 'NO' },
//   { name: 'Oslo Murmesterbedrift AS', country: 'NO' },
//   { name: 'Recover AS', country: 'NO' },
//   { name: 'Silje Laupstad', country: 'NO' },
//   { name: 'Jos Eiendomsservice AS', country: 'NO' },
//   { name: 'Hovde Fysioterapi AS', country: 'NO' },
//   { name: 'An Bygg AS', country: 'NO' },
//   { name: 'Mjøndalen Sport og Kultursenter AS', country: 'NO' },
//   { name: 'Øvermo Legesenter DA', country: 'NO' },
//   { name: 'Herøy Fysikalske Institutt DA', country: 'NO' },
//   { name: 'Dorothia G. Short', country: 'NO' },
//   { name: 'Mestergruppen Boligpartner AS', country: 'NO' },
//   { name: 'Ergofot Lillehammer AS', country: 'NO' },
//   { name: 'Ine Hauger AS', country: 'NO' },
//   { name: 'Uproxo AS', country: 'NO' },
//   { name: 'Fysioklinikken DA', country: 'NO' },
//   { name: 'Hugta AS', country: 'NO' },
//   { name: 'Grand Hotel AS', country: 'NO' },
//   { name: 'Proskin AS', country: 'NO' },
//   { name: 'Stas Nytorvet AS', country: 'NO' },
//   { name: 'Glc Satcom AS', country: 'NO' },
//   { name: 'Oeg Tegnekontor AS', country: 'NO' },
//   { name: 'Activ Hundeterapeut Synnøve Søvik', country: 'NO' },
//   { name: 'Naprapat Lindgaard AS', country: 'NO' },
//   { name: 'Ea Bygg og Montasje AS', country: 'NO' },
//   { name: 'Bjh - Arkitekter AS', country: 'NO' },
//   { name: 'Fotterapeut Anniken A. Torp', country: 'NO' },
//   { name: 'Studio Heimat AS', country: 'NO' },
//   { name: 'Klubben AS', country: 'NO' },
//   { name: 'Mestertømrerbygg AS', country: 'NO' },
//   { name: 'Oddrun Engans Fotpleie', country: 'NO' },
//   { name: 'To8 Bygg AS', country: 'NO' },
//   { name: 'Fotklinikken Lise Olsen', country: 'NO' },
//   { name: 'Sokna Rør AS', country: 'NO' },
//   { name: 'Martine Møller Christensen', country: 'NO' },
//   { name: 'Sajus AS', country: 'NO' },
//   { name: 'Stoa Bygg og Eiendom AS', country: 'NO' },
//   { name: 'Midt-Norsk Bygg og Eiendom AS', country: 'NO' },
//   { name: 'Lindset Entreprenør AS', country: 'NO' },
//   { name: 'Uavhengig Kontroll Oslo Akershus AS', country: 'NO' },
//   { name: 'Akersgaten 30 AS', country: 'NO' },
//   { name: 'Blå Kors Klinikk Lade Sa', country: 'NO' },
//   { name: 'Hagen Rør, Bygg og Anlegg AS', country: 'NO' },
//   { name: 'Fas Tec AS', country: 'NO' },
//   { name: 'Klinikk Salus Sandvik', country: 'NO' },
//   { name: 'Solgrid AS', country: 'NO' },
//   { name: 'Fotterapeut Sissel Heiberg', country: 'NO' },
//   { name: 'Haugane Takst AS', country: 'NO' },
//   { name: 'Service-Snekkern AS', country: 'NO' },
//   { name: 'Per Stave', country: 'NO' },
//   { name: 'Jan Tore Vik', country: 'NO' },
//   { name: 'Marit Olsen', country: 'NO' },
//   { name: 'O.v. Entreprenør AS', country: 'NO' },
//   { name: 'Njærheim Rør AS', country: 'NO' },
//   { name: 'Hydro Aluminium AS', country: 'NO' },
//   { name: 'Kvinesdal Kommune', country: 'NO' },
//   { name: 'Teknisk Rørservice AS', country: 'NO' },
//   { name: 'Nye Sandviksboder Legepraksis DA', country: 'NO' },
//   { name: 'Hl Rehab AS', country: 'NO' },
//   { name: 'Ihle Bygg AS', country: 'NO' },
//   { name: 'Stavanger Vvs AS', country: 'NO' },
//   { name: 'Long Time Liner Scandinavia AS', country: 'NO' },
//   { name: 'Gestaltterapeut Heidi Ulrikke Moen', country: 'NO' },
//   { name: 'Haugen Vvs AS', country: 'NO' },
//   { name: 'Frisør Randi V/ Randi Aas', country: 'NO' },
//   { name: 'Flaktveit Legesenter DA', country: 'NO' },
//   { name: 'Byggefirma Tunge AS', country: 'NO' },
//   { name: 'Studio Vabø AS', country: 'NO' },
//   { name: 'Eg Murservice AS', country: 'NO' },
//   { name: 'Helgeland Bygg AS', country: 'NO' },
//   { name: 'Byggbistand AS', country: 'NO' },
//   { name: 'Tb Bygg og Tømrerservice AS', country: 'NO' },
//   { name: 'Nordfjord Laft AS', country: 'NO' },
//   { name: 'Tordenskiolds Gate 8-10 AS', country: 'NO' },
//   { name: 'Sogn Varme og Piperehabilitering AS', country: 'NO' },
//   { name: 'Dr.nohman H. Ishaq AS', country: 'NO' },
//   { name: 'Eck Fysioterapi Elna Cathrine Karlsson', country: 'NO' },
//   { name: 'Eva Maria Lilja Thomessen', country: 'NO' },
//   { name: 'Tak og Beslag AS', country: 'NO' },
//   { name: 'Meløy Kommune', country: 'NO' },
//   { name: 'Glenn Ove Madland', country: 'NO' },
//   { name: 'Sunnfjord Kommune Naustdal Legesenter', country: 'NO' },
//   { name: 'Poverud Entreprenør AS', country: 'NO' },
//   { name: 'Tone Irens Fotklinikk Tone Iren Skjørtvedt', country: 'NO' },
//   { name: 'Nesbru Legesenter AS', country: 'NO' },
//   { name: 'Psykiater Anne Cecilie Harvei', country: 'NO' },
//   { name: 'Greåker Hud og Fotterapi AS', country: 'NO' },
//   { name: 'Borgeraas & Myrholt AS', country: 'NO' },
//   { name: 'Welhaven Rør og Elektro AS', country: 'NO' },
//   { name: 'Eide Byggservice AS', country: 'NO' },
//   { name: 'Haldis Skår Fotterapi', country: 'NO' },
//   { name: 'Fiskergata 46 AS', country: 'NO' },
//   { name: 'Innlandet Fylkeskommune', country: 'NO' },
//   { name: 'Dinfot AS', country: 'NO' },
//   { name: 'Hapaa AS', country: 'NO' },
//   { name: 'Agder Fysioterapi AS', country: 'NO' },
//   { name: 'Stian Juberg', country: 'NO' },
//   { name: 'Byggmester Bjarne Tveit AS', country: 'NO' },
//   { name: 'Gjømo Bygg AS', country: 'NO' },
//   { name: 'Arkon Arkitekt og Ingeniørkontor Birger Tveiten', country: 'NO' },
//   { name: 'Audna Bygg AS', country: 'NO' },
//   { name: 'O.b. Wiik A/S', country: 'NO' },
//   { name: 'Haaker/ Toves Muskelterapi', country: 'NO' },
//   { name: 'Spesialistlege AS', country: 'NO' },
//   { name: 'Rørleggermester Daniel K. Berland AS', country: 'NO' },
//   { name: 'Thomassen Bygg AS', country: 'NO' },
//   { name: 'Midt-Norsk Gjensidig Brannkasse', country: 'NO' },
//   { name: 'Brages Bilforretning AS', country: 'NO' },
//   { name: 'Adora Femme AS', country: 'NO' },
//   { name: 'Osteopati Norge AS', country: 'NO' },
//   { name: 'Grovfjord Bygg AS', country: 'NO' },
//   { name: 'Man Truck & Bus Norge AS', country: 'NO' },
//   { name: 'Matpulsen AS', country: 'NO' },
//   { name: 'Lenethj Fysioterapi og Akupunktur Lene Thorkildsen Jelsnes', country: 'NO' },
//   { name: 'Hundeparadiset Kompetansesenter AS', country: 'NO' },
//   { name: 'Dr. Klems Klinikk AS', country: 'NO' },
//   { name: 'Askøy Fotterapi AS', country: 'NO' },
//   { name: 'Fritzøe Eiendom AS', country: 'NO' },
//   { name: 'Massør og Muskelterapeut Nordbø', country: 'NO' },
//   { name: 'Bygdøy Allé 1 AS', country: 'NO' },
//   { name: 'Vinderen Hud & Kroppsterapi Tove Lindgård', country: 'NO' },
//   { name: 'Basic Hair AS', country: 'NO' },
//   { name: 'Klepp Kommune', country: 'NO' },
//   { name: 'Midtsundstad Fysioterapi', country: 'NO' },
//   { name: 'Bergen Nord Fysikalske Institutt og Manuellterapi i Åsane Neelam Bhatia', country: 'NO' },
//   { name: 'Palmgren AS', country: 'NO' },
//   { name: 'Råde Rørleggerservice AS', country: 'NO' },
//   { name: 'Smb Prosjektering AS', country: 'NO' },
//   { name: 'Atmos AS', country: 'NO' },
//   { name: 'Bølerveien 65 AS', country: 'NO' },
//   { name: 'Båtsfjord Rør AS', country: 'NO' },
//   { name: 'Vest Bygg Entreprenør AS', country: 'NO' },
//   { name: 'Oppland Boligkontroll og Takst AS', country: 'NO' },
//   { name: 'Bjerke Byggeservice AS', country: 'NO' },
//   { name: 'Frekhaug Fotterapi Thorsen', country: 'NO' },
//   { name: 'Bygg-Service Ole-Martin Kjennerud', country: 'NO' },
//   { name: 'Olav Hovde AS', country: 'NO' },
//   { name: 'Torshovdalen Legesenter AS', country: 'NO' },
//   { name: 'Kragerø Bolig og Byggelag', country: 'NO' },
//   { name: 'Rakkestad Slangeservice AS', country: 'NO' },
//   { name: 'Prosjektstyring Vest AS', country: 'NO' },
//   { name: 'Tømrermester Rune Øhren', country: 'NO' },
//   { name: 'Riste Arkitektur AS', country: 'NO' },
//   { name: 'Finans Norge Forsikringsdrift', country: 'NO' },
//   { name: 'Tromsø Osteopati AS', country: 'NO' },
//   { name: 'Nedre Slottsgate 21 AS', country: 'NO' },
//   { name: 'Lister Rør AS', country: 'NO' },
//   { name: 'Lier Rørsenter AS', country: 'NO' },
//   { name: 'Halvorsen Rørservice AS', country: 'NO' },
//   { name: 'Porsgrunn Boligstiftelse', country: 'NO' },
//   { name: 'Laks Klinikk AS', country: 'NO' },
//   { name: 'Haueng Bygg AS', country: 'NO' },
//   { name: 'Oslo Havn Kf', country: 'NO' },
//   { name: 'Rogne Bygg AS', country: 'NO' },
//   { name: 'B4 Jessheim AS', country: 'NO' },
//   { name: 'Re Mur AS', country: 'NO' },
//   { name: 'Takstmann Olav Øyen AS', country: 'NO' },
//   { name: 'Boplan Entreprenør AS', country: 'NO' },
//   { name: 'Tore Tollefsen Fysioterapi', country: 'NO' },
//   { name: 'Energimedisin AS', country: 'NO' },
//   { name: 'Rs Bygg & Maskin AS', country: 'NO' },
//   { name: 'Entrepretor AS', country: 'NO' },
//   { name: 'Fønix Frisør Heidi Gripstad', country: 'NO' },
//   { name: 'Selfors Installasjon AS', country: 'NO' },
//   { name: 'Bigera AS', country: 'NO' },
//   { name: 'Casa Consult AS', country: 'NO' },
//   { name: 'Fothjørnet Innehaver Turid Liestøl', country: 'NO' },
//   { name: 'Degvold Bygg ANS', country: 'NO' },
//   { name: 'Næringsparkvegen 2 AS', country: 'NO' },
//   { name: 'Bergen Øre-Nese-Hals AS', country: 'NO' },
//   { name: 'Carl Heftye Cash & Carry AS', country: 'NO' },
//   { name: 'A L Høyer Askim AS', country: 'NO' },
//   { name: 'Knutsen Bygg AS', country: 'NO' },
//   { name: 'Snorre Fjågesund', country: 'NO' },
//   { name: 'Profoyn AS', country: 'NO' },
//   { name: 'Manuela Hotvedt Essentials', country: 'NO' },
//   { name: 'H2 Dronningensgt AS', country: 'NO' },
//   { name: 'Anitas Fotklinikk Anita Nordanger', country: 'NO' },
//   { name: 'Fleksihus AS', country: 'NO' },
//   { name: 'Gunnerød & Langaas AS', country: 'NO' },
//   { name: 'Stener Salomonsen Arkitektkontor', country: 'NO' },
//   { name: 'Grev Legesenterdrift AS', country: 'NO' },
//   { name: 'Stavangerhytten AS', country: 'NO' },
//   { name: 'Loppa Kommune Legetjeneste Alminnelig Helsevern', country: 'NO' },
//   { name: 'Bente Lexberg - Massør', country: 'NO' },
//   { name: 'Småstrandgt. 6 AS', country: 'NO' },
//   { name: 'Flå Fotklinikk Ved Mona Bjerknes', country: 'NO' },
//   { name: 'Føniks Bygg AS', country: 'NO' },
//   { name: 'Tømrer Steffen Sørlie AS', country: 'NO' },
//   { name: 'Tømrermester Sverre Hannevold AS', country: 'NO' },
//   { name: 'Roy Andersen Rørleggerfirma', country: 'NO' },
//   { name: 'Powertest AS', country: 'NO' },
//   { name: 'Semy AS', country: 'NO' },
//   { name: 'Varjjat Bygg og Anlegg - Lassander', country: 'NO' },
//   { name: 'Einar Bøhler', country: 'NO' },
//   { name: 'Bygg & Tømrermester Jon Fjell AS', country: 'NO' },
//   { name: 'Norsk Landbruksrådgiving Øst', country: 'NO' },
//   { name: 'Fh Byggconsult AS', country: 'NO' },
//   { name: 'Salong Liss AS', country: 'NO' },
//   { name: 'Båt & Fritid AS', country: 'NO' },
//   { name: 'G2 Arkitekter AS', country: 'NO' },
//   { name: 'Vollen Hundepensjonat AS', country: 'NO' },
//   { name: 'Byggmester Ådnekvam AS', country: 'NO' },
//   { name: 'Bente Nybakk Holte Dame og Herrefrisør', country: 'NO' },
//   { name: 'B-Beauty Lenette Bebe', country: 'NO' },
//   { name: 'Consept Eiendom AS', country: 'NO' },
//   { name: 'Tønsberg Øyelegesenter AS', country: 'NO' },
//   { name: 'Haugland Bygg AS', country: 'NO' },
//   { name: 'Prosjekt Systemer AS', country: 'NO' },
//   { name: 'Terje J Ledahl AS', country: 'NO' },
//   { name: 'Vital Fysioterapi Eva Holdova', country: 'NO' },
//   { name: 'Oslo Kommune Kulturetaten', country: 'NO' },
//   { name: 'Gustavsen Rør AS', country: 'NO' },
//   { name: 'Leka Bygg AS', country: 'NO' },
//   { name: 'Byggmakker Handel AS avd Skien', country: 'NO' },
//   { name: 'Malinfrisør AS', country: 'NO' },
//   { name: 'Snekkermester Viggo Remman AS', country: 'NO' },
//   { name: 'Harila AS avd Verksted Hammerfest', country: 'NO' },
//   { name: 'Stabekk Nevrokiropraktiske AS', country: 'NO' },
//   { name: 'Klinikk Daub AS', country: 'NO' },
//   { name: 'Gina Jerpseth Rasmussen', country: 'NO' },
//   { name: 'Mor og Barn Fysioterapi AS', country: 'NO' },
//   { name: 'Nordstrand Øyeklinikk AS', country: 'NO' },
//   { name: 'Mjelde Bygg AS', country: 'NO' },
//   { name: 'Legespesialistene Simic & Strøm AS', country: 'NO' },
//   { name: 'Bh Bygg Eidfjord AS', country: 'NO' },
//   { name: 'Psykolog Belinda Kvalvik', country: 'NO' },
//   { name: 'Aremark Kommune', country: 'NO' },
//   { name: 'Larsen Bygg og Anlegg AS', country: 'NO' },
//   { name: 'Sørensens Fotterapi', country: 'NO' },
//   { name: 'Qifit Ruud', country: 'NO' },
//   { name: 'Friskoteket Rødberg Ingunn Løitegård', country: 'NO' },
//   { name: 'Alta Kommune', country: 'NO' },
//   { name: 'Blikkenslagermestrene Henry Hansen & Sønn AS', country: 'NO' },
//   { name: 'Fjellhamar Rørteknikk AS', country: 'NO' },
//   { name: 'Sjørbotten Fysioterapi', country: 'NO' },
//   { name: 'Wp Takst og Eiendom AS', country: 'NO' },
//   { name: 'Otto Blichfeldt AS', country: 'NO' },
//   { name: 'Pmg AS Naprapatlandslaget Horten', country: 'NO' },
//   { name: 'Akupunktør Siv Anett K. Høgfoss AS', country: 'NO' },
//   { name: 'Torstein Eiken Fysioterapi', country: 'NO' },
//   { name: 'Sivilingeniør Giert Aasheim AS', country: 'NO' },
//   { name: 'Villmarksflokken Pedersen', country: 'NO' },
//   { name: 'Geir Austvik', country: 'NO' },
//   { name: 'P. G. Bygg Service Piotr Goral', country: 'NO' },
//   { name: 'Torget Legesenter Rana AS', country: 'NO' },
//   { name: 'Tjelta Legesenter DA', country: 'NO' },
//   { name: 'Dermatvillingene AS', country: 'NO' },
//   { name: 'Marberg Bygg- og Tegneservice', country: 'NO' },
//   { name: 'Naprapathuset DA', country: 'NO' },
//   { name: 'Sandefjord Legesenter DA', country: 'NO' },
//   { name: 'Liebråten Bo & Omsorgshjem Christian Opsahl Moe', country: 'NO' },
//   { name: 'Godtland Rør og Industriservice AS', country: 'NO' },
//   { name: 'Dommersnes og Larsen AS', country: 'NO' },
//   { name: 'Pka Arkitekter AS', country: 'NO' },
//   { name: 'Lege Jean Claude Bishikwabo', country: 'NO' },
//   { name: 'Rørlegger Jørn Olsen', country: 'NO' },
//   { name: 'Vestlia Resort AS', country: 'NO' },
//   { name: 'Blikkenslageriet AS', country: 'NO' },
//   { name: 'Manuell Terapi Klinikken Østfold AS', country: 'NO' },
//   { name: 'Hørsel og Tinnitusklinikken AS', country: 'NO' },
//   { name: 'Knut Rasmussen Byggservice', country: 'NO' },
//   { name: 'Holm Vvs AS', country: 'NO' },
//   { name: 'Helt Rent Tjenester AS', country: 'NO' },
//   { name: 'Sissel Storaker Torgersen Lymfødembehandling', country: 'NO' },
//   { name: 'Brekke & Kleppe Anlegg AS', country: 'NO' },
//   { name: 'Christiania Malerbedrift AS', country: 'NO' },
//   { name: 'Hjemtakst AS', country: 'NO' },
//   { name: 'Kongensgate 2 Trondheim AS', country: 'NO' },
//   { name: 'Solsiden Spa og Velværesenter AS', country: 'NO' },
//   { name: 'Mn Rørleggerbedrift AS', country: 'NO' },
//   { name: 'Gunns Fotterapi og Ma-Uri Massasje Gunn Merete Mandal', country: 'NO' },
//   { name: 'Sentrum Fysioterapi, Stefan Imler', country: 'NO' },
//   { name: 'Klausen Elektro AS', country: 'NO' },
//   { name: 'Vestland Bygg & Entreprenør AS', country: 'NO' },
//   { name: 'Tones Fotklinikk AS', country: 'NO' },
//   { name: 'Nye Deliveien 5 AS', country: 'NO' },
//   { name: 'Ansnes Entreprenør AS', country: 'NO' },
//   { name: 'Lp Eiendom AS', country: 'NO' },
//   { name: 'Bjørnerudveien 24 ANS', country: 'NO' },
//   { name: 'Hele Foten V/Anita Svendsbakken', country: 'NO' },
//   { name: 'Frisørstugu AS', country: 'NO' },
//   { name: 'Hendrix Hair Torggata AS', country: 'NO' },
//   { name: 'Bygg Solution & Service AS', country: 'NO' },
//   { name: 'Tretten Fysikalske Institutt / Gustafsson', country: 'NO' },
//   { name: 'Klinikk Røa AS', country: 'NO' },
//   { name: 'Naprapat Albert Leirvik', country: 'NO' },
//   { name: 'Vitreo AS', country: 'NO' },
//   { name: '3 T Bygg AS', country: 'NO' },
//   { name: 'Scanturf AS', country: 'NO' },
//   { name: 'Norgesnaprapatene AS', country: 'NO' },
//   { name: 'Løkke Vvs', country: 'NO' },
//   { name: 'Konsepthus AS', country: 'NO' },
//   { name: 'Aubert Fysioterapi', country: 'NO' },
//   { name: 'Dronningensgate 40 AS', country: 'NO' },
//   { name: 'Naprapatdoktoren AS', country: 'NO' },
//   { name: 'Inntre Kjeldstad AS avd Steinkjer', country: 'NO' },
//   { name: 'Romerike Elektro AS', country: 'NO' },
//   { name: 'Tjora Hjarte- og Lungespesialist AS', country: 'NO' },
//   { name: 'Moldis Byggservice AS', country: 'NO' },
//   { name: 'Rp Bygg & Eiendom AS', country: 'NO' },
//   { name: 'Lida AS', country: 'NO' },
//   { name: 'Tomstad AS', country: 'NO' },
//   { name: 'Asp Vvs AS', country: 'NO' },
//   { name: 'Elite Snekkerservice AS', country: 'NO' },
//   { name: 'Garden Transport AS', country: 'NO' },
//   { name: 'Numedal Bygg AS', country: 'NO' },
//   { name: 'Byggmester Ingar Olsen AS', country: 'NO' },
//   { name: 'Gunnar Nyland Hjertepraksis', country: 'NO' },
//   { name: 'Legevakten i Arendal Interkommunal Legevakt', country: 'NO' },
//   { name: 'Sport Holding Retail AS', country: 'NO' },
//   { name: 'Mer Mari Enger Rådgivning', country: 'NO' },
//   { name: 'Byggepartner Øst AS', country: 'NO' },
//   { name: 'Anastasii Shestova /Power Dog Fysio og Rehabilitering', country: 'NO' },
//   { name: 'Rælingen Graveservice AS', country: 'NO' },
//   { name: 'Raw Trening & Behandling AS', country: 'NO' },
//   { name: 'Va Prosjektering AS', country: 'NO' },
//   { name: 'Foteksperten AS', country: 'NO' },
//   { name: 'Stiftelsen Setesdal Folkehøgskule', country: 'NO' },
//   { name: 'Cellin Byggtjenester AS', country: 'NO' },
//   { name: 'Heff Bygg AS', country: 'NO' },
//   { name: 'Nyland Byggeadministrasjon AS', country: 'NO' },
//   { name: 'Agder Betongsaging AS', country: 'NO' },
//   { name: 'Næstby Fabrikk AS', country: 'NO' },
//   { name: 'Knut Farestveit Rør & Sveis', country: 'NO' },
//   { name: 'Blå Kors Norge', country: 'NO' },
//   { name: 'Fh Bygg Tømrerteam AS', country: 'NO' },
//   { name: 'på Tå AS', country: 'NO' },
//   { name: 'By Adelina AS', country: 'NO' },
//   { name: 'Lødingen Kommune', country: 'NO' },
//   { name: 'Bygg og Skadeservice AS', country: 'NO' },
//   { name: 'Salong Mari Hudpleie og Fysioterapi AS', country: 'NO' },
//   { name: 'We Group AS', country: 'NO' },
//   { name: 'Ca Klikikken AS', country: 'NO' },
//   { name: 'Molde Naprapatklinikk Sanne Bjørsvik', country: 'NO' },
//   { name: 'Strek Prosjektering AS', country: 'NO' },
//   { name: 'HS Rise Bygg AS', country: 'NO' },
//   { name: 'Muskelterapeut Alexander Karlsen', country: 'NO' },
//   { name: 'Steinkjerbygg Kf', country: 'NO' },
//   { name: 'Gjemnes Kommune Kommunelegen', country: 'NO' },
//   { name: 'Kpp-Byggadministrasjon AS', country: 'NO' },
//   { name: 'Winges Service AS', country: 'NO' },
//   { name: 'Mediwell AS', country: 'NO' },
//   { name: 'Mariannes Frisørsalong', country: 'NO' },
//   { name: 'Fotterapeut Wicki Nordstaa Palkin', country: 'NO' },
//   { name: 'Lund Legesenter AS', country: 'NO' },
//   { name: 'Nystøl & Fagerhol AS', country: 'NO' },
//   { name: 'Byggpartner Jørn Sandberg AS', country: 'NO' },
//   { name: 'K.l.bygg & Håndverkertjenester AS', country: 'NO' },
//   { name: 'E i Salten AS', country: 'NO' },
//   { name: 'Psykolog Rune Aaen Jørgensen', country: 'NO' },
//   { name: 'Murmestrene Tisløv AS', country: 'NO' },
//   { name: 'Tele-Land Service AS', country: 'NO' },
//   { name: 'Byggmester Ragnar Pedersen AS', country: 'NO' },
//   { name: 'Bekkestua Senter Drift II AS', country: 'NO' },
//   { name: 'Treverk AS', country: 'NO' },
//   { name: 'Tømrermester Jan Vidar Nes AS', country: 'NO' },
//   { name: 'Øystein Lorentzen', country: 'NO' },
//   { name: 'Kosmetisk Dermatologisk Sykepleier Olianne Wik Sogn', country: 'NO' },
//   { name: 'Hudpleier1 AS', country: 'NO' },
//   { name: 'Tømrer Skrede & Sønner AS', country: 'NO' },
//   { name: 'Murmester T Pettersen AS', country: 'NO' },
//   { name: 'Gardermoen Logistikkbygg AS', country: 'NO' },
//   { name: 'Viking Vvs AS', country: 'NO' },
//   { name: 'A Klinikken AS', country: 'NO' },
//   { name: 'Grevens Legekontor DA', country: 'NO' },
//   { name: 'Sv Byggteknikk AS', country: 'NO' },
//   { name: 'Hammerfest Bygg AS', country: 'NO' },
//   { name: 'Ygårds Hus AS', country: 'NO' },
//   { name: 'Pmg AS Naprapatlandslaget Eidsvoll-Råholt', country: 'NO' },
//   { name: 'Pedersen Massasje og Muskelterapi', country: 'NO' },
//   { name: 'Selbu Boligsystem AS', country: 'NO' },
//   { name: 'Mg Link AS', country: 'NO' },
//   { name: 'Byvvs AS', country: 'NO' },
//   { name: 'Limonella AS', country: 'NO' },
//   { name: 'Nordocks AS', country: 'NO' },
//   { name: 'Meløy Vvs AS', country: 'NO' },
//   { name: 'Håndverkere Linas AS', country: 'NO' },
//   { name: 'Hol Kommune', country: 'NO' },
//   { name: 'Næringshus AS', country: 'NO' },
//   { name: 'Tores Vvs AS', country: 'NO' },
//   { name: 'Norpro Bygg AS', country: 'NO' },
//   { name: 'Jon Arne Langørgen AS', country: 'NO' },
//   { name: 'Luana Felipe Ramos', country: 'NO' },
//   { name: 'Hemnes Mek Verksted AS', country: 'NO' },
//   { name: 'Dst Arkitekter AS', country: 'NO' },
//   { name: 'Spesialistsenteret AS', country: 'NO' },
//   { name: 'Fot Fin Fotklinikk Finserås Turid Finserås', country: 'NO' },
//   { name: 'Oslogynekologene AS', country: 'NO' },
//   { name: 'K-Foss Vedlikehold AS', country: 'NO' },
//   { name: 'Flåten Fysioterapi DA', country: 'NO' },
//   { name: 'Tromsø Indremedisinske Spesialistsenter AS', country: 'NO' },
//   { name: 'Komorebi Arkitekter AS', country: 'NO' },
//   { name: 'Arkitektfirma Jon Vikøren AS', country: 'NO' },
//   { name: 'Helse Nord-Trøndelag Hf', country: 'NO' },
//   { name: 'Tegnekonsulenten Hestetun Limited Nuf', country: 'NO' },
//   { name: 'Marit Bright Equiterapi', country: 'NO' },
//   { name: 'Steinkjer Kommune', country: 'NO' },
//   { name: 'Vest Maskin AS', country: 'NO' },
//   { name: 'Jærprosjekt AS', country: 'NO' },
//   { name: 'Kammen Dame og Herrefrisør AS', country: 'NO' },
//   { name: 'Sequoia Utvikling AS', country: 'NO' },
//   { name: 'Tønsberg Kommune', country: 'NO' },
//   { name: 'Vikna Kommune Under Sletting Fra 01.01.2020', country: 'NO' },
//   { name: 'Sandholt Næringsbygg AS', country: 'NO' },
//   { name: 'Bømlo Mesterrør AS', country: 'NO' },
//   { name: 'Mmt Byggservice AS', country: 'NO' },
//   { name: 'Antonia Aline Marques Vieira', country: 'NO' },
//   { name: 'Moss Kommune', country: 'NO' },
//   { name: 'Ppt Trøndelag Fylkeskommune', country: 'NO' },
//   { name: 'Hoffsveien 4 AS', country: 'NO' },
//   { name: 'Borgedal Jan Erik', country: 'NO' },
//   { name: 'Åssiden Rør AS', country: 'NO' },
//   { name: 'Lenes Beauty Box Ltd Nuf', country: 'NO' },
//   { name: 'Borg Forvaltning AS', country: 'NO' },
//   { name: 'Nettpartner AS', country: 'NO' },
//   { name: 'Lund Stanseveien AS', country: 'NO' },
//   { name: 'Aha Eiendom AS', country: 'NO' },
//   { name: 'Støre Arkitekter AS', country: 'NO' },
//   { name: 'Byggmodell AS', country: 'NO' },
//   { name: 'Kolloen Service AS', country: 'NO' },
//   { name: 'Sano Vita AS', country: 'NO' },
//   { name: 'Cal Trykk AS', country: 'NO' },
//   { name: 'Bergen Va AS', country: 'NO' },
//   { name: 'Mandal Naprapatklinikk Anette Skogsfjord', country: 'NO' },
//   { name: 'Tvedestrand Kommunale Boligstiftelse', country: 'NO' },
//   { name: 'Føtter og Velvære Laila Rogstad', country: 'NO' },
//   { name: 'Hud- og Laserklinikken AS', country: 'NO' },
//   { name: 'Romsøegården Eiendom AS', country: 'NO' },
//   { name: 'Solheimsveien 10 AS', country: 'NO' },
//   { name: 'Kirsten Marie Sørum Gangsø, Lunner Fotklinikk', country: 'NO' },
//   { name: 'Samnanger Kommune', country: 'NO' },
//   { name: 'Bg Utleie AS', country: 'NO' },
//   { name: 'Øyeklinikk Majlinger AS', country: 'NO' },
//   { name: 'Hinderveien 2 AS', country: 'NO' },
//   { name: 'Øyelege Frode Gaustad', country: 'NO' },
//   { name: 'Sjøsia Legekontor ANS', country: 'NO' },
//   { name: 'Nord Studentsamskipnad', country: 'NO' },
//   { name: 'Jtm Bygg AS', country: 'NO' },
//   { name: 'Helle Tennøe Andersen', country: 'NO' },
//   { name: 'Rundberg Fysioterapi', country: 'NO' },
//   { name: 'Strømsveien 230 AS', country: 'NO' },
//   { name: 'Tom Verpe AS', country: 'NO' },
//   { name: 'Mesterhus Levanger AS', country: 'NO' },
//   { name: 'Nore Laft AS', country: 'NO' },
//   { name: 'Annegret Sabine Åsheim', country: 'NO' },
//   { name: 'Ringerike Vvs AS', country: 'NO' },
//   { name: 'Beauty Touch Clinic Sayin', country: 'NO' },
//   { name: 'Folldal Bygg AS', country: 'NO' },
//   { name: 'Rør & Varme Volker Schöpflin AS', country: 'NO' },
//   { name: 'Slattum Legekontor Subra', country: 'NO' },
//   { name: 'Gundersen Sven', country: 'NO' },
//   { name: 'Telemark Fengsel Kragerø Avdeling', country: 'NO' },
//   { name: 'Bli Fin Klinikk Isabel Cosmi', country: 'NO' },
//   { name: 'Lavangen Bygg AS', country: 'NO' },
//   { name: 'Boligmesteren AS', country: 'NO' },
//   { name: 'Tone S Fotterapi AS', country: 'NO' },
//   { name: 'Rørlegger Evensen AS', country: 'NO' },
//   { name: 'Steen Eiendom Entreprenør AS', country: 'NO' },
//   { name: 'Borgen Legesenter DA', country: 'NO' },
//   { name: 'Lili Frisør AS', country: 'NO' },
//   { name: 'Consult1 AS', country: 'NO' },
//   { name: 'Solumsmoen Helse og Velvære', country: 'NO' },
//   { name: 'Hanna Klokkerud', country: 'NO' },
//   { name: 'Andenæs Vvs AS', country: 'NO' },
//   { name: 'Arna & Åsane Rørleggerservice AS', country: 'NO' },
//   { name: 'Henriksen Prosjekt AS', country: 'NO' },
//   { name: 'Unik Hjemmeservice AS', country: 'NO' },
//   { name: 'Austevoll Kommune', country: 'NO' },
//   { name: 'Hadsel Kommune Vesterålen Legevakt', country: 'NO' },
//   { name: 'Inger Marie Højfeldt', country: 'NO' },
//   { name: 'Joakim Helsing', country: 'NO' },
//   { name: 'Langørgen AS', country: 'NO' },
//   { name: 'Byggservice Nord-Østerdal AS', country: 'NO' },
//   { name: 'Fotterapeuten Miriam Fredrick', country: 'NO' },
//   { name: 'Kongsberg Teknologipark AS', country: 'NO' },
//   { name: 'Skogfaret Arkitekter AS', country: 'NO' },
//   { name: 'Tønsberg Lymfødem og Feldenkrais Studio Kristin Ruder', country: 'NO' },
//   { name: 'Divine Clinic AS', country: 'NO' },
//   { name: 'Dafro AS', country: 'NO' },
//   { name: 'Dermatologisk Poliklinikk Sarpsborg AS', country: 'NO' },
//   { name: 'Betong Bolig AS', country: 'NO' },
//   { name: 'Re Arkitektur AS', country: 'NO' },
//   { name: 'K A Karlsen Bygg AS', country: 'NO' },
//   { name: 'Roald Service AS', country: 'NO' },
//   { name: 'Skullerud AS', country: 'NO' },
//   { name: 'Fotograf Linda Brattvang', country: 'NO' },
//   { name: 'Moens Byggservice AS', country: 'NO' },
//   { name: 'Pettersen Bygg og Renovering AS', country: 'NO' },
//   { name: 'Byggmesterfirma Jørgensen & Kemkers AS', country: 'NO' },
//   { name: 'Flis & Mur Murmesterforretning AS', country: 'NO' },
//   { name: 'Læringsverkstedet Gruppen AS', country: 'NO' },
//   { name: 'Rørleggermester Edvard Tjøstheim AS', country: 'NO' },
//   { name: 'Front Forvaltning AS', country: 'NO' },
//   { name: 'Lye Fysioterapi AS', country: 'NO' },
//   { name: 'Frøland Vvs AS', country: 'NO' },
//   { name: 'Sigma Entreprenør AS', country: 'NO' },
//   { name: 'Abris AS', country: 'NO' },
//   { name: 'Varme & Bad AS avd Uvdal Vvs', country: 'NO' },
//   { name: 'Madeleine Ulmi Lunde', country: 'NO' },
//   { name: 'Gunnar Brovig', country: 'NO' },
//   { name: 'Ski Urologiske Spesialistsenter AS', country: 'NO' },
//   { name: 'Norway Solar AS', country: 'NO' },
//   { name: 'Caverion Norge AS', country: 'NO' },
//   { name: 'Bergen Multiservice AS', country: 'NO' },
//   { name: 'Lh Elektro AS', country: 'NO' },
//   { name: 'Hår-A-Kutten AS', country: 'NO' },
//   { name: 'Pmg AS Naprapatlandslaget Stavanger', country: 'NO' },
//   { name: 'Handverkeren Bygg og Utleie AS', country: 'NO' },
//   { name: 'Rørleggermester Kjell Aunmo AS', country: 'NO' },
//   { name: 'Kvartalet Nygaardsgaten 28-30 AS', country: 'NO' },
//   { name: 'Sognafoten AS', country: 'NO' },
//   { name: 'Friske Føtter AS', country: 'NO' },
//   { name: 'Lund Lillestrøm AS', country: 'NO' },
//   { name: 'Øav 88 AS', country: 'NO' },
//   { name: 'Hanssen Byggservice AS', country: 'NO' },
//   { name: 'Eivind Aasnes', country: 'NO' },
//   { name: 'Kaffe Arkitektur & Design AS', country: 'NO' },
//   { name: 'Øyenlege Grete Mork', country: 'NO' },
//   { name: 'Meland Bygg og Landbruk', country: 'NO' },
//   { name: 'Brokelandsheia Øst 3 AS', country: 'NO' },
//   { name: 'Forus Fot & Hudklinikk Mary-Ann Skogen', country: 'NO' },
//   { name: 'Jø-Bygg AS', country: 'NO' },
//   { name: 'Osloveien 4 AS', country: 'NO' },
//   { name: 'Ingrid Skjerdal', country: 'NO' },
//   { name: 'Otta Fysikalske Institutt', country: 'NO' },
//   { name: 'Halden Kommune', country: 'NO' },
//   { name: 'St Sikkerhet & Lås Technology AS', country: 'NO' },
//   { name: 'Hair Club Sandvika AS', country: 'NO' },
//   { name: 'Alf Larsen AS', country: 'NO' },
//   { name: 'Vågsfjord Legesenter', country: 'NO' },
//   { name: 'Schneider Electric Norge AS', country: 'NO' },
//   { name: 'Kiropraktor Martin Bergum', country: 'NO' },
//   { name: 'Gjøvaag Rørfornying AS', country: 'NO' },
//   { name: 'Aasegården AS', country: 'NO' },
//   { name: 'Sma Prosjekt AS', country: 'NO' },
//   { name: 'Try Rør AS', country: 'NO' },
//   { name: 'Tegne & Byggeservice AS', country: 'NO' },
//   { name: 'Asiss AS', country: 'NO' },
//   { name: 'Rakon Bygg AS', country: 'NO' },
//   { name: 'Teielegene AS', country: 'NO' },
//   { name: 'Modulvegger Bergen AS', country: 'NO' },
//   { name: 'Wenches Gofot Wenche Margrethe Lie', country: 'NO' },
//   { name: 'Grønvold Bygg', country: 'NO' },
//   { name: 'Tromsø Psykologbehandling AS', country: 'NO' },
//   { name: 'Uthuse AS', country: 'NO' },
//   { name: 'Fjøssystemer Bygg AS', country: 'NO' },
//   { name: 'Ramstad Rørleggerservice AS', country: 'NO' },
//   { name: 'Vandsvik Mek Verksted AS', country: 'NO' },
//   { name: 'Ila Fysioterapi AS', country: 'NO' },
//   { name: 'Fagerholt Transport', country: 'NO' },
//   { name: 'Rørleggerane AS', country: 'NO' },
//   { name: 'Døviken Fotterapi', country: 'NO' },
//   { name: 'Roger Slettvoll AS', country: 'NO' },
//   { name: 'Frisvold Skogtjenester', country: 'NO' },
//   { name: 'Skibrek Hud & Helhetlig Helse', country: 'NO' },
//   { name: 'Tingvoll Kommune', country: 'NO' },
//   { name: 'Studio Smuget AS', country: 'NO' },
//   { name: 'Toyota Nordjord og Førde AS avd Verksted Førde', country: 'NO' },
//   { name: 'Seek Bygg AS', country: 'NO' },
//   { name: 'Skjåk Fotklinikk AS', country: 'NO' },
//   { name: 'Z-Ark AS', country: 'NO' },
//   { name: 'Byggmester Reidar Vallestad AS', country: 'NO' },
//   { name: 'Rygg & Rehab AS', country: 'NO' },
//   { name: 'Bola Entreprenør AS', country: 'NO' },
//   { name: 'Rusånes Fabrikker AS', country: 'NO' },
//   { name: 'Salberg Trening og Fysioterapi AS', country: 'NO' },
//   { name: 'Arcus-Gruppen AS', country: 'NO' },
//   { name: 'Haziraj Fysioterapi', country: 'NO' },
//   { name: 'Tømrerfirma Fossen Stenberg AS', country: 'NO' },
//   { name: 'Lervik Klinikk', country: 'NO' },
//   { name: 'Anlegg & Eiendom AS', country: 'NO' },
//   { name: 'Peak Arkitekter AS', country: 'NO' },
//   { name: 'Iselinns Fotklinikk Iselinn Sørlien Gjertsen', country: 'NO' },
//   { name: 'Sætre Rolf Ole', country: 'NO' },
//   { name: 'Byggmester J. I. Larsen AS', country: 'NO' },
//   { name: 'Blekkspruten Buskerud AS', country: 'NO' },
//   { name: 'Hair By Marja Klami', country: 'NO' },
//   { name: 'Hide Naprapatklinikk', country: 'NO' },
//   { name: 'Temahud AS', country: 'NO' },
//   { name: 'Devik Park Propco AS', country: 'NO' },
//   { name: 'Elegant Frisør & Velvære AS', country: 'NO' },
//   { name: 'Byggmester Jon Kåshagen AS', country: 'NO' },
//   { name: 'Tømrer Magnar Moland', country: 'NO' },
//   { name: 'Ivar Romøren Maler- og Byggtapetserfirma AS', country: 'NO' },
//   { name: 'Njård', country: 'NO' },
//   { name: 'Moskenes Vvs AS', country: 'NO' },
//   { name: 'Giskegjerde Eiendom', country: 'NO' },
//   { name: 'Vår Byggmester AS', country: 'NO' },
//   { name: 'Cmnre S6 AS', country: 'NO' },
//   { name: 'Futura Entreprenør AS', country: 'NO' },
//   { name: 'Vitalitet AS', country: 'NO' },
//   { name: 'Medilaser AS', country: 'NO' },
//   { name: 'Telemark Betongpuss og Forskaling AS', country: 'NO' },
//   { name: 'Hudkilden AS', country: 'NO' },
//   { name: 'Varmbobygg Fosen AS', country: 'NO' },
//   { name: 'Bygg Betong og Stein AS', country: 'NO' },
//   { name: 'Malermestrene Romøren & Stephens AS', country: 'NO' },
//   { name: 'Bergenfotterapeut AS', country: 'NO' },
//   { name: 'Byggmester Tor E Johansen AS', country: 'NO' },
//   { name: 'Thrana Øyeklinikk AS', country: 'NO' },
//   { name: 'Fina AS', country: 'NO' },
//   { name: 'Skaug John Martin Tømrermester', country: 'NO' },
//   { name: 'Sunn Fothelse Khk Kristine H Kalhovd', country: 'NO' },
//   { name: 'Sk Bakken Bygg AS', country: 'NO' },
//   { name: 'Kiropraktorsenteret i Hammerfest AS', country: 'NO' },
//   { name: 'Øen Hyttebygg AS', country: 'NO' },
//   { name: 'Varme & Bad AS avd Sykkylven Rør', country: 'NO' },
//   { name: 'Ola Sandeggen', country: 'NO' },
//   { name: 'Ivar Bråthen Mekaniske AS', country: 'NO' },
//   { name: 'Blender Interiør AS', country: 'NO' },
//   { name: 'Tømrermester Rune Hoel AS', country: 'NO' },
//   { name: 'Kiropraktor AS', country: 'NO' },
//   { name: 'Agder Byggtjenester AS', country: 'NO' },
//   { name: 'Føhnix AS', country: 'NO' },
//   { name: 'Nordic Carpenters AS', country: 'NO' },
//   { name: 'Byggkompetanse Kai Vardeheim', country: 'NO' },
//   { name: 'Jan Andersen & Sønn AS Bygg og Tømrermester', country: 'NO' },
//   { name: 'Terje Sunde AS', country: 'NO' },
//   { name: 'Sivilingeniør Godhavn AS', country: 'NO' },
//   { name: 'Fysioterapeut Tone Jennie Eriksen', country: 'NO' },
//   { name: 'Pioner Vvs AS', country: 'NO' },
//   { name: 'Jæren Spesialistklinikk AS', country: 'NO' },
//   { name: 'Ving Utvikling AS', country: 'NO' },
//   { name: 'Rørleggermester J.o. Rustad AS', country: 'NO' },
//   { name: 'Jeanettes Fotterapiklinikk Jeanette Arna', country: 'NO' },
//   { name: 'Bryn James Autorisert Fotterapeut', country: 'NO' },
//   { name: 'Skado Bygg Uab', country: 'NO' },
//   { name: 'Fløysand Va AS', country: 'NO' },
//   { name: 'Mari Kaupang Mikkelsen Brathagen', country: 'NO' },
//   { name: 'Alstahaug Kommune', country: 'NO' },
//   { name: 'Roald Amundsensplass 1 AS', country: 'NO' },
//   { name: 'Oneco Elektro AS', country: 'NO' },
//   { name: 'Hillevåg Kiropraktorsenter AS', country: 'NO' },
//   { name: 'Rebecca Sæbø Fotklinikk', country: 'NO' },
//   { name: 'Farsund Kommune', country: 'NO' },
//   { name: 'Salong Lobi V/Birgitte Rype Pauls', country: 'NO' },
//   { name: 'Bama Industri AS', country: 'NO' },
//   { name: 'Rørlegger Otto Harry Olsen AS', country: 'NO' },
//   { name: 'Visus Øyelegesenter AS', country: 'NO' },
//   { name: 'M-Team AS', country: 'NO' },
//   { name: 'Stas Hår & Bryn AS', country: 'NO' },
//   { name: 'Hanstveit Bygg AS', country: 'NO' },
//   { name: 'Sameie Legegruppen Tms', country: 'NO' },
//   { name: 'Knut Langaas AS', country: 'NO' },
//   { name: 'Bygg og Betong AS', country: 'NO' },
//   { name: 'Byggmester Terje Hynne AS', country: 'NO' },
//   { name: 'Arkivisjon Jon Borge Johnsen', country: 'NO' },
//   { name: 'Anv Gruppen AS', country: 'NO' },
//   { name: 'MARIUSZ KRUPIŃSKI AUTOMOTIVE', country: 'PL' },
//   { name: 'T T TML SP Z O O', country: 'PL' },
//   { name: 'DĄBROWSKI KRZYSZTOF ELEKAM', country: 'PL' },
//   { name: 'DAMP SERWIS MARCIN KOMALA SPÓŁKA JAWNA', country: 'PL' },
//   { name: 'JACEK POŁOŃSKI ZAKŁAD USŁUGOWO HANDLOWY', country: 'PL' },
//   { name: 'USŁUGI PRZEWOZOWO TURYSTYCZNE ROBERT BANASIEWICZ', country: 'PL' },
//   { name: 'EURO TRANS S C', country: 'PL' },
//   { name: 'PLIMET PIOTR MAZIK', country: 'PL' },
//   { name: 'ROTERTRANS USŁUGI TRANSPORTOWE I POMOC DROGOWA ROBERT ROTER', country: 'PL' },
//   { name: 'PAULINA WIERASZKO', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE ARTUR & PATRYCJA SMYKA SP Z O O', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO PRODUKCYJNO HANDLOWO USŁUGOWE MAŁGORZATA KUBIAK', country: 'PL' },
//   { name: 'ZAKŁAD USŁUG LEŚNYCH TOMASZ SZTABIŃSKI', country: 'PL' },
//   { name: 'FHU WOJTEX EŁK WOJCIECH JAROSŁAW ZACKIEWICZ', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE TOMEX TOMASZ KRUK', country: 'PL' },
//   { name: 'DARIUSZ BEKALARCZYK', country: 'PL' },
//   { name: 'SZYMON KRUK KRUK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE AB PLUS HURT DETAL ANDRZEJ BRANIEWICZ', country: 'PL' },
//   { name: 'LEV TRANS SP Z O O', country: 'PL' },
//   { name: 'ANDRZEJ KUNDEGÓRSKI ZAKŁAD REMONTOWO BUDOWLANY', country: 'PL' },
//   { name: 'PATRYK DROZDOL', country: 'PL' },
//   { name: 'HORCOM SZYMON HOROWSKI', country: 'PL' },
//   { name: 'RAPTUR JERZY LIPIEC', country: 'PL' },
//   { name: 'REDRIVE TRANSPORT ADAM MICHALAK', country: 'PL' },
//   { name: 'JAKUB ŻUKOWSKI', country: 'PL' },
//   { name: 'P H U S KORONA LESZEK KALUŹNIAK', country: 'PL' },
//   { name: 'DARIUSZ BRZOZOWSKI USŁUGI TRANSPORTOWE', country: 'PL' },
//   { name: 'PACER TOMASZ AUTOMATIC CONTROL', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE I PRACE ZIEMNE ROMAN SZCZEPKOWSKI', country: 'PL' },
//   { name: 'P C U CONG UOC PHAM', country: 'PL' },
//   { name: 'BARBARA SALWIN PRZEDSIĘBIORSTWO WIELOBRANŻOWE MBS', country: 'PL' },
//   { name: 'PR CONSULTING PIOTR RYBIŃSKI', country: 'PL' },
//   { name: 'KWIACIARNIA AZALIA ŁUKASZ PATRYK MICHALAK', country: 'PL' },
//   { name: 'GALEN KACPER LEGAN', country: 'PL' },
//   { name: 'EKO TRANS KAROL HALIGOWSKI', country: 'PL' },
//   { name: 'RP PLUS SP Z O O', country: 'PL' },
//   { name: 'CRANERIGGERS SP Z O O', country: 'PL' },
//   { name: 'HALNIAK II MATEUSZ SZCZEREK', country: 'PL' },
//   { name: 'ŁUKASZ GRĘDA USŁUGI BUDOWLANO MONTAŻOWE', country: 'PL' },
//   { name: 'AL TRANS GRZEGORZ PAWEŁ PUŚCIAN', country: 'PL' },
//   { name: 'AUTO HANDEL JOANNA WALCZAK', country: 'PL' },
//   { name: 'MONA MONIKA SŁOMCZEWSKA', country: 'PL' },
//   { name: 'JOANNA KMIECIK EVENT BAARD', country: 'PL' },
//   { name: 'ELEKTROMECHANIKA SAMOCHODOWA ANDRZEJ WĘGRZYN', country: 'PL' },
//   { name: 'W P TRANSPORT WIESŁAW PIECZENIAK', country: 'PL' },
//   { name: 'GREEN2DAY SP Z O O', country: 'PL' },
//   { name: 'BIS CAR SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE SCAN TRANS PIOTR CECELSKI', country: 'PL' },
//   { name: 'GRUPA NIXON PATRYK ŁUKASIK', country: 'PL' },
//   { name: 'ZAKŁAD PRODUKCYJNO USŁUGOWY TOMI ZDZISŁAW TOMALA', country: 'PL' },
//   { name: 'HMD DONO SP Z O O', country: 'PL' },
//   { name: 'IZO HURT PIOTR SZTORC', country: 'PL' },
//   { name: 'MISJO TRANS MIROSŁAW JARCO', country: 'PL' },
//   { name: 'F U KSG TOMASZ ŁUCZAK', country: 'PL' },
//   { name: 'ŁOZO WOZI MICHAŁ ŁOZOWSKI', country: 'PL' },
//   { name: '2R SP Z O O', country: 'PL' },
//   { name: 'LAKMEDIC ANDRZEJ GNIADEK', country: 'PL' },
//   { name: 'F H U RAFATRANS RAFAŁ GRZYBOWSKI', country: 'PL' },
//   { name: 'EMO ANDRZEJ DENKIEWICZ', country: 'PL' },
//   { name: 'KAMSOT USŁUGI REMONTOWO BUDOWLANE KAMIL SOT', country: 'PL' },
//   { name: 'FIRMA TRANSPORTOWO HANDLOWA PIOTR SZUCA', country: 'PL' },
//   { name: 'DOM BLACH SP Z O O', country: 'PL' },
//   { name: 'ALPA ASENIZACJA ALEKSANDER CHIMIAK PAWEŁ SŁABY S C', country: 'PL' },
//   { name: 'ER GROUP ELŻBIETA ROMANOWSKA', country: 'PL' },
//   { name: 'AG GRZEJNIKI DESIGN AG DRZWI DESIGN RADOX RADIATORS POLSKA ANITA DEJNACKA', country: 'PL' },
//   { name: 'OŚRODEK SZKOLENIA KIEROWCÓW MOTO WIWA S C LEON WIELICZKO DARIUSZ WASZKOWI', country: 'PL' },
//   { name: 'JANUSZ GANCARCZYK USŁUGI TRANSPORTOWE GANCARCZYK', country: 'PL' },
//   { name: 'ZAKŁAD USŁUGOWO HANDLOWY TRANS KOP KAMIL MITULSKI', country: 'PL' },
//   { name: 'MIDO SP Z O O', country: 'PL' },
//   { name: 'AGATOR TRZCIŃSKI ROBERT', country: 'PL' },
//   { name: 'FIRMA TRANSPORTOWO HANDLOWA KS BUD KAZIMIERZ SOBISZ', country: 'PL' },
//   { name: 'KOTECH KRZYSZTOF KOŁODZIEJ', country: 'PL' },
//   { name: 'AUTO PLUS ANDRZEJ GRYGORCZUK', country: 'PL' },
//   { name: 'ELFACH MARIA DASZKIEWICZ', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO PRODUKCYJNO USŁUGOWO HANDLOWE ROGOWSKI S C BEATA CHOLEWI', country: 'PL' },
//   { name: 'TT EXPO DAMIAN TUŁACZ', country: 'PL' },
//   { name: 'DRUKARNIA WEJHERPLAST SP Z O O', country: 'PL' },
//   { name: 'BAYERN SERVICE SP Z O O', country: 'PL' },
//   { name: 'SPÓŁDZIELNIA PRODUKCYJNO USŁUGOWA RODŁO', country: 'PL' },
//   { name: 'RK INŻYNIERIA RAFAŁ KANIOWSKI', country: 'PL' },
//   { name: 'P H U PAWEŁ OPALIŃSKI', country: 'PL' },
//   { name: 'TRANS SP Z O O', country: 'PL' },
//   { name: 'ZGP TRUCK SP Z O O', country: 'PL' },
//   { name: 'DO BETTER SP Z O O', country: 'PL' },
//   { name: 'ROL MENKA PAWEŁ NARTOWICZ', country: 'PL' },
//   { name: 'TOM TRANS TOMASZ JANASZCZAK', country: 'PL' },
//   { name: 'IDNT BARTŁOMIEJ WYSOCKI', country: 'PL' },
//   { name: 'ART TOUR PRZEDSIĘBIORSTWO TRANSPORTOWE ARTUR WOJNAKOWSKI', country: 'PL' },
//   { name: 'TRANSPORT PUBLICZNY KRZYSZTOF STROMSKI', country: 'PL' },
//   { name: 'MAREK MOSZCZYŃSKI ARTSTOM', country: 'PL' },
//   { name: 'S TRANS PATRYCJA LESIAK', country: 'PL' },
//   { name: 'ANDRZEJ DRAWC ANDRUS', country: 'PL' },
//   { name: 'BARKA ADAM MURAWSKI', country: 'PL' },
//   { name: 'STANISŁAW ZAREMBA USŁUGI ROLNICZO TRANSPORTOWE', country: 'PL' },
//   { name: 'PROBRAM ADAM KUREK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO USŁUGOWO ZAOPATRZENIOWE MAR TER MAREK MALINOWSKI', country: 'PL' },
//   { name: 'DK RENT DARIUSZ RESZKA', country: 'PL' },
//   { name: 'SŁAWOMIR BĄCZEK FIRMA HANDLOWO USŁUGOWA SŁAWROL', country: 'PL' },
//   { name: 'RASZEWSKI RADOSŁAW FIRMA RASZEWSKI I SYN', country: 'PL' },
//   { name: 'BOLEK TRANS PAWEŁ MACIEJEWSKI', country: 'PL' },
//   { name: 'BĄCZKOWSKI EXPO SŁAWOMIR BĄCZKOWSKI', country: 'PL' },
//   { name: 'MICHAŁ RADWAŃSKI USŁUGI TRANSPORTOWE', country: 'PL' },
//   { name: 'FALKOR WORD SP Z O O', country: 'PL' },
//   { name: 'BENKO SP Z O O', country: 'PL' },
//   { name: 'ELEKTROMEX ZBIGNIEW GOŁĄB', country: 'PL' },
//   { name: 'KUNIKOWSKI LUDWIK KUNIK', country: 'PL' },
//   { name: 'ZAKŁAD MIĘSNY NACHMAN JAN NACHMAN', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE KRYSTIAN ŻURAWSKI', country: 'PL' },
//   { name: 'MIKAUT MARCIN WARZYCHA', country: 'PL' },
//   { name: 'PHU ROBERT IWANEK', country: 'PL' },
//   { name: 'ŁUKASZ KASPEREK', country: 'PL' },
//   { name: 'USŁUGI ASENIZACYJNO PODNOŚNIKOWE JANEKO JAROSŁAW JANEK', country: 'PL' },
//   { name: 'MAR AUTO MARCIN PARNACKI', country: 'PL' },
//   { name: 'TOMASZ JĘSIAK MARTOM', country: 'PL' },
//   { name: 'PRZEMYSŁAW PATOŁA IT CARS', country: 'PL' },
//   { name: 'DARIUSZ BIAŁASIK FIRMA BUDOWLANA', country: 'PL' },
//   { name: 'DSM PRZEDSIĘBIORSTWO USŁUG KOMUNALNYCH SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE PAULINA MAJCHRZAK', country: 'PL' },
//   { name: 'HENRYK KOSZAŁKA HENBUD ZAKŁAD BUDOWLANY', country: 'PL' },
//   { name: 'PRZEMYSŁAW LIEBE', country: 'PL' },
//   { name: 'ROJAM MAJOR PREDKIEL SPÓŁKA JAWNA', country: 'PL' },
//   { name: 'INTER CARGO ANDRZEJ ARMATOWSKI', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE RADOSŁAW NAWORSKI', country: 'PL' },
//   { name: 'MTBIKE SP Z O O', country: 'PL' },
//   { name: 'ROTA TRANS SANIAK BOGUSŁAW', country: 'PL' },
//   { name: 'PREGO PODNOŚNIKI KOSZOWE PIOTR GRALKA', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE ŁUKASZ PORĘBSKI USŁUGI TRANSPORTOWE', country: 'PL' },
//   { name: 'DACHOWE CENTRUM SP Z O O', country: 'PL' },
//   { name: 'MAXI TRANSPORT DOMINIKA KARAŚ', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO WIELOBRANŻOWE ARTMEB STASIAK KRZYSZTOF', country: 'PL' },
//   { name: 'KAWOMAT VENDING SP Z O O', country: 'PL' },
//   { name: 'PAWEŁ WARSZEWSKI WARSZEWSKI', country: 'PL' },
//   { name: 'FHU KAMEL ADAM KULPANOWSKI', country: 'PL' },
//   { name: 'SPEED S C S PODGÓRSKI A KREFT', country: 'PL' },
//   { name: 'BIAŁY TRANSPORT DAWID BIAŁK', country: 'PL' },
//   { name: 'COOL DRIVE SP Z O O', country: 'PL' },
//   { name: 'CESLA HALINA BRZEZINA', country: 'PL' },
//   { name: 'CZASOWE AUTO EWELINA JABŁOŃSKA', country: 'PL' },
//   { name: 'PRZEWÓZ OSÓB I TOWARÓW DARIUSZ KŁAK', country: 'PL' },
//   { name: 'DAMIAN MUSZYŃSKI DAMPIASK', country: 'PL' },
//   { name: 'PAWEŁ MOTYKA SURPLAST', country: 'PL' },
//   { name: 'EMPROJET SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE TOMASZ MIKŁASZEWSKI', country: 'PL' },
//   { name: 'BALVITEN SP Z O O', country: 'PL' },
//   { name: 'ZAKŁAD ROBÓT ELEKTRYCZNYCH I BUDOWLANYCH SP Z O O SPÓŁKA KOMANDYTOWA', country: 'PL' },
//   { name: 'VIA GROUP VOLODYMYR KOVTUN', country: 'PL' },
//   { name: 'VICTORIA AGATA OSIŃSKA', country: 'PL' },
//   { name: 'MIĘDZYNARODOWY TRANSPORT DROGOWY RAJKO PAWEŁ', country: 'PL' },
//   { name: 'EKO2 JACEK SERWACZAK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE GÓRKA ZDZISŁAW GÓRKA', country: 'PL' },
//   { name: 'OLI TRANS BARTOSZ ŁYSEK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO USŁUGOWE ALI RADECKI ŁUKASZ', country: 'PL' },
//   { name: 'AUTO KOMFORT BIS S C', country: 'PL' },
//   { name: 'M TRANS MARCIN ŻURAWSKI', country: 'PL' },
//   { name: 'ŚWIAT DREWNA LP SP Z O O', country: 'PL' },
//   { name: 'MAXI CARS PIOTR WIŚNIEWSKI', country: 'PL' },
//   { name: 'ODWIERTY KOZIENICE GRZEGORZ GRUDZIEŃ', country: 'PL' },
//   { name: 'DAWMAR DAWID TEKIELI', country: 'PL' },
//   { name: 'WRS RAFAŁ SZMYRGAŁŁO', country: 'PL' },
//   { name: 'TOMASZ WRONIAK PPHU UNICORN T&T', country: 'PL' },
//   { name: 'HANSCH SŁAWOMIR USŁUGI STOLARSKIE', country: 'PL' },
//   { name: 'FIBERMAL JACEK MALICKI', country: 'PL' },
//   { name: 'STREFA ARTUR KOZAK', country: 'PL' },
//   { name: 'INCHEM POLONIA SP Z O O', country: 'PL' },
//   { name: 'DKS DOROTA SZUCHNIK', country: 'PL' },
//   { name: 'NT GROUP SYSTEMY INFORMATYCZNE SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE TOMASZ MARKIEWICZ', country: 'PL' },
//   { name: 'PAJEWSKI MIROSŁAW STEFAN AUTO MIREX', country: 'PL' },
//   { name: 'DUDI TRANS DOMINIK DUDEK', country: 'PL' },
//   { name: 'LEGALEX SP Z O O', country: 'PL' },
//   { name: 'WOJCIECH BRZOSTOWSKI ULYSSES', country: 'PL' },
//   { name: 'INPEL USŁUGI TRANSPORTOWE WIOLETTA PELACZYK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO WODNO KANALIZACYJNE SP Z O O', country: 'PL' },
//   { name: 'VASTINT POLAND SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE TOMEX TOMASZ LYPP', country: 'PL' },
//   { name: 'ALTRANS LOGISTICS SP Z O O', country: 'PL' },
//   { name: 'KRISSCAR KRZYSZTOF NESTER', country: 'PL' },
//   { name: 'AN BUD ANNA BALANT', country: 'PL' },
//   { name: 'FIRMA USŁUGOWO HANDLOWA SPRZEDAŻ CIĄGNIKÓW I MASZYN ROLNICZYCH WOŹNIAK RO', country: 'PL' },
//   { name: 'KS SERVICE SP Z O O SP Z O O', country: 'PL' },
//   { name: 'MAT LUK SP Z O O', country: 'PL' },
//   { name: 'MULTI PAWEŁ KACZMARCZYK', country: 'PL' },
//   { name: 'OBORSKI STANISŁAW JACEK FIRMA FORTUNA', country: 'PL' },
//   { name: 'A&M CAR SERVICE MARIUSZ MIĘTKA', country: 'PL' },
//   { name: 'FIRMA USŁUGOWO TRANSPORTOWA TRANS BET WŁADYSŁAW SZEJNER', country: 'PL' },
//   { name: 'F H U MAAX KOP RAFAŁ GODZIK', country: 'PL' },
//   { name: 'WARMEKO GORAJEK JAROSŁAW', country: 'PL' },
//   { name: 'PRO BRUK SP Z O O', country: 'PL' },
//   { name: 'BIURO OCHRONY SPARTAN SP Z O O', country: 'PL' },
//   { name: 'F H U DI LESŁAW CWYNAR', country: 'PL' },
//   { name: 'ANDRZEJ ANKOWITSCH AN CORP', country: 'PL' },
//   { name: 'CREATIVE OLEKSII FILENKO', country: 'PL' },
//   { name: 'USŁUGI ASENIZACYJNE MILCZAREK ROMUALD', country: 'PL' },
//   { name: 'HERMAN MACIEJ HEROLD', country: 'PL' },
//   { name: 'PEGASUS GROUP EUROPE SP Z O O', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO PRODUKCYJNO HANDLOWO USŁUGOWE TOM TOMASZ JARZĄB', country: 'PL' },
//   { name: 'MVH SP Z O O', country: 'PL' },
//   { name: 'FIRMA BULEX ALEKSANDER NESZEW', country: 'PL' },
//   { name: 'PATRO SP Z O O', country: 'PL' },
//   { name: 'MATYŚKIEWICZ MIROSŁAW P P H U BAREL', country: 'PL' },
//   { name: 'MIERZEJEWSKI MARIUSZ MAKAR STUDIO MARIUSZ MIERZEJEWSKI', country: 'PL' },
//   { name: 'WELDING INSTALLATIONS PROJECTS DOŁĘGA WYRAZ BUNIOWSKI SPÓŁKA JAWNA', country: 'PL' },
//   { name: 'ŁUCIÓW WIESŁAW ZAKŁAD USŁUGOWO REMONTOWY PAVO', country: 'PL' },
//   { name: 'CENTRUM KLINKIERU SCHUTZ SPÓŁKA JAWNA', country: 'PL' },
//   { name: 'AUTO POMOC MIROSŁAW PIEREWOJ', country: 'PL' },
//   { name: 'FILIPOWICZ SP Z O O', country: 'PL' },
//   { name: 'AUTO DŁUGA PIOTR NASZEWSKI', country: 'PL' },
//   { name: 'CAR PLUS MAREK BRYŁA', country: 'PL' },
//   { name: 'KRZYSZTOF PRZYDZIAŁ USŁUGI STOLARSKO CIESIELSKIE', country: 'PL' },
//   { name: 'RAMO MONIKA ŚMIERZCHALSKA NOWAK', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO USŁUGOWO HANDLOWE DULAT GRZEGORZ DULAT', country: 'PL' },
//   { name: 'SWAY TRANSPORT ŁUKASZ SUZIN', country: 'PL' },
//   { name: 'RAFAŁ ZADORA FIRMA PRODUKCYJNO USŁUGOWA ZIRADOR BIS', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE RAJS M MICHAŁ KASZUBA', country: 'PL' },
//   { name: 'KRÓLIKOWSKI&KWAK SPÓŁKA JAWNA MARCIN KRÓLIKOWSKI DAWID KWAK  W LIKWIDACJ', country: 'PL' },
//   { name: 'HIGH5IVE 1 AND 2 SP Z O O', country: 'PL' },
//   { name: 'TRANS PAK JANUSZ PAKUŁA', country: 'PL' },
//   { name: 'DRY TOUCH SOLUTIONS SP Z O O', country: 'PL' },
//   { name: 'NEOVIS JACEK LESZCZYŃSKI', country: 'PL' },
//   { name: 'PRZEMYSŁAW JUREK JJ TRANSPORT', country: 'PL' },
//   { name: 'DOMINIK PĘKALA USŁUGI TRANSPORTOWE I POMOCY DROGOWEJ', country: 'PL' },
//   { name: 'LS TRANS MARCIN LESZCZYŃSKI & ŁUKASZ SZPOTKOWSKI S C', country: 'PL' },
//   { name: 'ZENEX BOGUMIŁA SKIBICKA', country: 'PL' },
//   { name: 'SYLWESTER SP Z O O', country: 'PL' },
//   { name: 'TUSKER MILLET PAWEŁ DUDZIK', country: 'PL' },
//   { name: 'MASTMAX SP Z O O', country: 'PL' },
//   { name: 'ARTUR USŁUGI TRANSPORTOWE WYNAJEM AUTOKARÓW I BUSÓW ARTUR ZDUNIAK', country: 'PL' },
//   { name: 'HYDROTANK SP Z O O', country: 'PL' },
//   { name: 'POWIAT WŁOCŁAWSKI', country: 'PL' },
//   { name: 'ŁUKASZ TREPCZYK CARGO', country: 'PL' },
//   { name: 'AUTODROM ADAM RYTTER', country: 'PL' },
//   { name: 'ABES SP Z O O', country: 'PL' },
//   { name: 'GRANDCAR GRZEGORZ GIERSZEWSKI', country: 'PL' },
//   { name: 'MAREK MAZUR KARCZMA STAROPOLSKA AUTO ŚWIAT USŁUGI ASENIZACYJNE', country: 'PL' },
//   { name: 'GÓRZNY ADRIAN GÓRZNY', country: 'PL' },
//   { name: 'EUROTOM TOMASZ CIOSEK', country: 'PL' },
//   { name: 'KBS MONT BARTŁOMIEJ KASYNA', country: 'PL' },
//   { name: 'MACATECH MACIEJ MIERNIK', country: 'PL' },
//   { name: 'MIROSŁAW JARYCH I BIS PRZEWOZY AUTOKAROWE II BIURO TURYSTYCZNE TRAVEL BIS', country: 'PL' },
//   { name: 'EDKAN SP Z O O', country: 'PL' },
//   { name: 'ACC ELECTRIC ARKADIUSZ JABŁOŃSKI', country: 'PL' },
//   { name: 'TDKL DARIUSZ KUŹMA SYSTEMY TELEWIZYJNE', country: 'PL' },
//   { name: 'PRZEMYSŁAW WYPYCH FIRMA BIO VIKA', country: 'PL' },
//   { name: 'FIRMA TRANSPORTOWO USŁUGOWO HANDLOWA NIKO ŁUKASZ NIEDŹWIECKI', country: 'PL' },
//   { name: 'EMIL TRANS RADOSŁAW MAŁUCH', country: 'PL' },
//   { name: 'PHU MATYX MACIEJ TYSKI', country: 'PL' },
//   { name: 'USŁUGI DEKARSKIE IZOLACJE BARTŁOMIEJ GULA', country: 'PL' },
//   { name: 'IPO SYSTEM S C K MAREK W MAREK', country: 'PL' },
//   { name: 'TERESA ŚWIERZBIŃSKA TESTA', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWO ROLNE JAN KULECZKA', country: 'PL' },
//   { name: 'OLIVIT SP Z O O', country: 'PL' },
//   { name: 'BLUE VISAGE SP Z O O', country: 'PL' },
//   { name: 'PPHU MALUSZEK JERZY TIMOSZUK', country: 'PL' },
//   { name: 'ARM SOLUTION ALEKSANDRA WĄTROBIŃSKA', country: 'PL' },
//   { name: 'QUYEN ANH VO', country: 'PL' },
//   { name: 'AH EKOL TRANS SP Z O O', country: 'PL' },
//   { name: 'SANDECKI SP Z O O', country: 'PL' },
//   { name: 'BUBULA GRZEGORZ BUBU MED RATOWNICTWO MEDYCZNE USŁUGI MEDYCZNE', country: 'PL' },
//   { name: 'MAXUS TECHNOLOGY GROUP SP Z O O', country: 'PL' },
//   { name: 'WOJNO ZBIGNIEW FIRMA HANDLOWO USŁUGOWA POL KRUSZ', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO WODOCIĄGOWO KANALIZACYJNE KWIDZYN SP Z O O', country: 'PL' },
//   { name: 'WO WENT ADAM WOCIAL', country: 'PL' },
//   { name: 'PROTON BOGUSŁAW KOSTECKI', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO PRODUKCYJNO HANDLOWO USŁUGOWE ADAM POL ADAM ADAMOWSKI', country: 'PL' },
//   { name: 'DUŻY WÓZ MACIEJ RZEPIŃSKI', country: 'PL' },
//   { name: 'PRUS TRANS PATRYK PRUS', country: 'PL' },
//   { name: 'AKONDA SP Z O O', country: 'PL' },
//   { name: 'MIKA PELLET SP Z O O', country: 'PL' },
//   { name: 'FIRMA PRZEWOZOWA NORGAL TRANS NORBERT GALAS', country: 'PL' },
//   { name: 'SANITET MICHAŁ DOMAŃSKI KRYSTYNA DOMAŃSKA S C', country: 'PL' },
//   { name: 'P H U OLDAM DAMIAN DUDEK', country: 'PL' },
//   { name: 'CLEAN 4ONE SP Z O O', country: 'PL' },
//   { name: 'R TRADE RAFAŁ TARKOWSKI', country: 'PL' },
//   { name: 'DEVANCO SP Z O O', country: 'PL' },
//   { name: 'JOACHIM PASTERNOK DANIELS CAR', country: 'PL' },
//   { name: 'QLETA SP Z O O', country: 'PL' },
//   { name: 'ZAKŁAD USŁUGOWO TRANSPORTOWY ANDRZEJ BOJKA', country: 'PL' },
//   { name: 'PRINTSERVIS ANDRZEJ KOWALSKI', country: 'PL' },
//   { name: 'TRAVELCOMFORT JOANNA PŁUGOWSKA', country: 'PL' },
//   { name: 'BUDOREX AIR SP Z O O', country: 'PL' },
//   { name: 'POZORSKI S C KATARZYNA POZORSKA PIOTR POZORSKI', country: 'PL' },
//   { name: 'MATEUSZ MUCHA', country: 'PL' },
//   { name: 'MU VET I SIERAKOWSKA A CHUDY BIS S C', country: 'PL' },
//   { name: 'IGARO ARKADIUSZ BACZEWSKI', country: 'PL' },
//   { name: 'MOGANO MONIKA GÓRA', country: 'PL' },
//   { name: 'FIRMA HANDLOWO USŁUGOWA SŁAWOMIR KRYSZTOFIAK', country: 'PL' },
//   { name: 'BROKER UBEZPIECZENIOWY ADAM RYDLEWICZ', country: 'PL' },
//   { name: 'TPNETS COM SP Z O O', country: 'PL' },
//   { name: 'DS TRANSPORT DAWID SZALIŃSKI', country: 'PL' },
//   { name: 'TOTAL FARM SZYMCZAK JÓZEF', country: 'PL' },
//   { name: 'GLOBAL PROJECT ANETA MARCINIUK', country: 'PL' },
//   { name: 'NOVOTECH SP Z O O', country: 'PL' },
//   { name: 'OBWOŹNY I STACJINARNY HANDEL HURT DETAL ART SPOŻYWCZO PRZEMYSŁOWO ROLNYMI', country: 'PL' },
//   { name: 'FABRYKA ZIELENI SP Z O O', country: 'PL' },
//   { name: 'JAKUBIAK ROBERT PRZEDSIĘBIORSTWO PRODUKCYJNO USŁUGOWO HANDLOWE ABIS', country: 'PL' },
//   { name: 'DAWID JASIŃSKI AUTO POMOC', country: 'PL' },
//   { name: 'F P H U SPEED CAR RADOSŁAW JASZCZYK', country: 'PL' },
//   { name: 'KER KONRAD JAWOREK', country: 'PL' },
//   { name: 'GO CARGO PLUS SP Z O O', country: 'PL' },
//   { name: 'FIRMA TRANSPORTOWA PAMAT TRANS WOJCIECH PACZOS', country: 'PL' },
//   { name: 'FHU KOWMIX DŹWIGI KRZYSZTOF KOWALSKI', country: 'PL' },
//   { name: 'BOWMAT MATEUSZ KOPCZYŃSKI', country: 'PL' },
//   { name: 'FIRMA USŁUGOWA MARCIN WAWRZYNIAK', country: 'PL' },
//   { name: 'TAGADALA KATARZYNA SZCZEGODZIŃSKA', country: 'PL' },
//   { name: 'SERWIS GSM P ZACHOLSKA SPÓŁKA JAWNA', country: 'PL' },
//   { name: 'VOLT BAU ELECTRIC SP Z O O', country: 'PL' },
//   { name: 'WYMIENAUTO PL PAWEŁ SOLECKI', country: 'PL' },
//   { name: 'RNIKO ELIZA RUDŹ', country: 'PL' },
//   { name: 'VW TEAM KRZYSZTOF BĄK', country: 'PL' },
//   { name: 'MICHTOP EWELINA SKRZYPIEC', country: 'PL' },
//   { name: 'MEBLE PASEK IRENEUSZ', country: 'PL' },
//   { name: 'FENIX RENATA OSTROWSKA', country: 'PL' },
//   { name: 'RAFAS RAFAŁ SMOKOWSKI', country: 'PL' },
//   { name: 'BIN 2 SP Z O O', country: 'PL' },
//   { name: 'SKTRANSPORT SYLWESTER KMIOŁEK', country: 'PL' },
//   { name: 'RAFAŁ ZAWADZKI', country: 'PL' },
//   { name: 'MARGO TRAVEL MARCIN FIJAŁKOWSKI', country: 'PL' },
//   { name: 'KULCZYCCY GROUP SP Z O O', country: 'PL' },
//   { name: 'ZBIGNIEW GRZYMAŁA HOLDING', country: 'PL' },
//   { name: 'AUTOPOL SP Z O O', country: 'PL' },
//   { name: 'OGÓLNOBUDOWLANE PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE RAFAŁ BOREK', country: 'PL' },
//   { name: 'BOOM SERVICE SP Z O O', country: 'PL' },
//   { name: 'MATEUSZ OKSENIUK OXEN TRANS', country: 'PL' },
//   { name: 'SEBASTIAN BOGUSZ BOGDACH', country: 'PL' },
//   { name: 'ANYWAY LOGISTIC SP Z O O', country: 'PL' },
//   { name: 'AVE GROUP SP Z O O', country: 'PL' },
//   { name: 'PANMAR CZEKAŃSKA SZMYD SPÓŁKA JAWNA W RESTRUKTURYZACJI', country: 'PL' },
//   { name: 'M M METAL BUD MACIEJ MISZTALD', country: 'PL' },
//   { name: 'BRUK OGRODY BARTOSZ MIKOŁAJEWSKI', country: 'PL' },
//   { name: 'COMMVOLT SP Z O O', country: 'PL' },
//   { name: 'ZIELNIK CAFE SP Z O O', country: 'PL' },
//   { name: 'TOMASZ SZYMANOWSKI', country: 'PL' },
//   { name: 'PIOTR JEZNACH PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE TRANS SPLOT', country: 'PL' },
//   { name: 'SEBMAR MARCIN WITKOWSKI', country: 'PL' },
//   { name: 'WĄŻ ADAM RENOWACJA NAGROBKÓW TRANSPORT', country: 'PL' },
//   { name: 'ARGOS SP Z O O', country: 'PL' },
//   { name: 'ROBERT BŁACHOWICZ AGENCJA USŁUGOWO HANDLOWA GOLDING', country: 'PL' },
//   { name: 'WIOLETA NALEWAJKA SZANDOR', country: 'PL' },
//   { name: 'G FRACHT GRZEGORZ GŁADKOWSKI', country: 'PL' },
//   { name: 'MICHAŁ MADEJA JK', country: 'PL' },
//   { name: 'SPRZEDAŻ CZĘŚCI MECHANICZNYCH TOMASZ KOZŁOWSKI', country: 'PL' },
//   { name: 'TILABELS JANUSZ NIECKULA', country: 'PL' },
//   { name: 'FENIX EXPRESS MAŁGORZATA JAŚKIEWICZ', country: 'PL' },
//   { name: 'BARTOSZ MAZUR MAZTRANS', country: 'PL' },
//   { name: 'ROBERT LEITUNGSBAU SP Z O O', country: 'PL' },
//   { name: 'DAWID WUDEL MD', country: 'PL' },
//   { name: 'NATANTRANS KRZYSZTOF JANIK', country: 'PL' },
//   { name: 'CENTER PLAST SP Z O O', country: 'PL' },
//   { name: 'TOMASZ BULICZ', country: 'PL' },
//   { name: 'FIRMA TRANS MARC MARIUSZ JARCO', country: 'PL' },
//   { name: 'AQUAVITA SP Z O O', country: 'PL' },
//   { name: 'K&K TRANS S C', country: 'PL' },
//   { name: 'RADOSŁAW KLEIN PPHU KLERAD', country: 'PL' },
//   { name: 'RAF HUS RAFAŁ HUS', country: 'PL' },
//   { name: 'TRAVERS SP Z O O', country: 'PL' },
//   { name: 'TRANSPORT WYWÓZ ŚMIECI MARIAN FLISIK', country: 'PL' },
//   { name: 'FIRMA HANDLOWA SENVITAL GRZEGORZ PYTA', country: 'PL' },
//   { name: 'P P H U ELEKTROMECHANIKA HYDRAULIKA ARTUR ADASZEWSKI', country: 'PL' },
//   { name: 'PAWEŁ NOWICKI', country: 'PL' },
//   { name: 'LOONG SP Z O O', country: 'PL' },
//   { name: 'PIZZALOVER DAWID BUCIOR', country: 'PL' },
//   { name: 'PRZEDSIĘBIORSTWO HANDLOWO USŁUGOWE ARGWIK ARKADIUSZ WALOSZEK', country: 'PL' },
//   { name: 'MRRE INVEST SP Z O O', country: 'PL' },
//   { name: 'ŁUKASZ MATEJEK ML TRANS', country: 'PL' },
//   { name: 'AUTO PARTNER KRYNDA LESZEK KRYNDA', country: 'PL' },
//   { name: 'MONOLIT TLM SP Z O O', country: 'PL' },
//   { name: 'BER HOL JOANNA BERTRANDT', country: 'PL' },
//   { name: 'D&K HABER SP Z O O', country: 'PL' },
//   { name: 'USŁUGI TRANSPORTOWE WYKOPY ROZBIÓRKI HANDEL RYBIŃSKI SŁAWOMIR', country: 'PL' },
//   { name: 'PIOTR SUMIŃSKI SUMMIT', country: 'PL' },
//   { name: 'LUKAS TRANS ŁUKASZ GRZESIAK', country: 'PL' },
//   { name: 'KANGAROO TRANSPORT SP Z O O  W LIKWIDACJI', country: 'PL' },
//   { name: 'FEDOS SP Z O O', country: 'PL' },
//   { name: 'MOLITECH TOMASZ JAWORSKI', country: 'PL' },
//   { name: 'VASTINT ROMANIA SRL', country: 'RO' },
//   { name: 'Stenvalvet 752 Lund Spettet AB', country: 'SE' },
//   { name: 'Östersundshem AB', country: 'SE' },
//   { name: 'Evolv Kuröd 3 AB', country: 'SE' },
//   { name: 'NSF 3 LivReal Västerås 1 AB', country: 'SE' },
//   { name: 'Lagerhome Sweden Ringpärmen 3 AB', country: 'SE' },
//   { name: 'Xxl Sport & Vildmark AB', country: 'SE' },
//   { name: 'Öberg, Sandra Isabella', country: 'SE' },
//   { name: 'Naprapatgruppen Täby Centrum AB', country: 'SE' },
//   { name: 'Emifel AB', country: 'SE' },
//   { name: 'Swedish Logistic Property AB', country: 'SE' },
//   { name: 'CareReal NSF III Löddeköpinge 1 AB', country: 'SE' },
//   { name: 'Lagerhome Sweden Rev 6 AB', country: 'SE' },
//   { name: 'Stenvalvet 254 Eskilstuna Forskaren AB', country: 'SE' },
//   { name: 'NSF V Sweden Åkern AB', country: 'SE' },
//   { name: 'Vik Vilval, Silje', country: 'SE' },
//   { name: 'Malmö kommun', country: 'SE' },
//   { name: 'Ellas hundhälsa', country: 'SE' },
//   { name: 'Sista versen 90866 AB', country: 'SE' },
//   { name: 'Chiropraktik Akuten Limhamn HB', country: 'SE' },
//   { name: 'Vätet 3 i Norrköping AB', country: 'SE' },
//   { name: 'Norrköping Asken 2 och 3 AB', country: 'SE' },
//   { name: 'SEPARK BORLÄNGE INGEBORG 1 AB', country: 'SE' },
//   { name: 'NSF IV LivReal Slagsta Strand 3 AB', country: 'SE' },
//   { name: 'AB Platzer Låssby 3:143', country: 'SE' },
//   { name: 'NSF IV LivReal Slagsta Strand 4 AB', country: 'SE' },
//   { name: 'Lagerhome Sweden Högsbo 26:6 KB', country: 'SE' },
//   { name: 'Granit Bostad Bryggvägen AB', country: 'SE' },
//   { name: 'I Balans Fysioterapi Hälsingland AB', country: 'SE' },
//   { name: 'Movette Fastigheter AB', country: 'SE' },
//   { name: 'Prologis Sweden XXXVIII AB', country: 'SE' },
//   { name: 'Gustavsberg Centrum Fastighets AB', country: 'SE' },
//   { name: 'Invela Plåtslagaren 7 AB', country: 'SE' },
//   { name: 'Evolv Bågsågen AB', country: 'SE' },
//   { name: 'Fastighets AB Luleåkronan', country: 'SE' },
//   { name: 'Bravida Sverige AB', country: 'SE' },
//   { name: 'Kroppskliniken i Sigtuna AB', country: 'SE' },
//   { name: 'Culture Casbah Östra Fastighets AB', country: 'SE' },
//   { name: 'SBC Sveriges Bostadsrättscentrum AB', country: 'SE' },
//   { name: 'Specialistkliniken Norra AB', country: 'SE' },
//   { name: 'Alma Property Partners III AB', country: 'SE' },
//   { name: 'Åre HundRehab AB', country: 'SE' },
//   { name: 'Medical EFFEKT i Stockholm AB', country: 'SE' },
//   { name: 'V Real Estate Livs Ekshärad 11 AB', country: 'SE' },
//   { name: 'Erik Marsch AB', country: 'SE' },
//   { name: 'T2 Naprapati / Ergonomi', country: 'SE' },
//   { name: 'Fastighets AB Industrivägen 24 i Härryda', country: 'SE' },
//   { name: 'Fastighetsläraren i Stockholm AB', country: 'SE' },
//   { name: 'Granit Bostad Duvan AB', country: 'SE' },
//   { name: 'V Real Estate Livs Järfälla 39 AB', country: 'SE' },
//   { name: 'Fitness & Hälsa Vimmerby AB', country: 'SE' },
//   { name: 'Oiger Eskilshem 1:9 AB', country: 'SE' },
//   { name: 'Anna-Karins Rygg- och Ledklinik', country: 'SE' },
//   { name: 'Nordic Income Fund CareReal Falun 2 KB', country: 'SE' },
//   { name: 'NSF V CareReal Hangaren AB', country: 'SE' },
//   { name: 'Järngänget AB', country: 'SE' },
//   { name: 'Oiger Norr 47:7 AB', country: 'SE' },
//   { name: 'Ufit AB', country: 'SE' },
//   { name: 'Kiropraktorvård Stockholm AB', country: 'SE' },
//   { name: 'Oiger Tulpanen 3 AB', country: 'SE' },
//   { name: 'Jewe AB', country: 'SE' },
//   { name: 'Slättö Core Lärkan AB', country: 'SE' },
//   { name: 'K2A Hyresbostäder I Sundsvall AB', country: 'SE' },
//   { name: 'Lagerhome Sweden Högsbo 26:7 KB', country: 'SE' },
//   { name: 'Platzer Fastigheter AB', country: 'SE' },
//   { name: 'Göran Sjöström Naprapat', country: 'SE' },
//   { name: 'NSF V CareReal Jordskalvet 3 AB', country: 'SE' },
//   { name: 'Stenvalvet 290 Götene Leoparden AB', country: 'SE' },
//   { name: 'Oiger Karlskrona I AB', country: 'SE' },
//   { name: 'Osteofysio Sverige AB', country: 'SE' },
//   { name: 'KiroFys i Sverige AB', country: 'SE' },
//   { name: 'Naprapat Julia Mälman', country: 'SE' },
//   { name: 'Rygg-och Idrottsskadekliniken i Kalmar', country: 'SE' },
//   { name: 'Skandia Fastigheter AB', country: 'SE' },
//   { name: 'Nordic Income Fund LivReal Bålsta AB', country: 'SE' },
//   { name: 'Fastighetsbolaget Överstycket 15 AB', country: 'SE' },
//   { name: 'Hammarö Naprapatklinik AB', country: 'SE' },
//   { name: 'Tingvalla Naprapatklinik AB', country: 'SE' },
//   { name: 'Evolv Glashyttan AB', country: 'SE' },
//   { name: 'K2A LSS Nyköping AB', country: 'SE' },
//   { name: 'Balans och Rörelse i Sverige AB', country: 'SE' },
//   { name: 'V Real Estate Överkalix 5 AB', country: 'SE' },
//   { name: 'Prologis Sweden XXVII AB', country: 'SE' },
//   { name: 'NSF V CareReal Saltmästaren AB', country: 'SE' },
//   { name: 'Stenvalvet 240 Väsby Vilunda AB', country: 'SE' },
//   { name: 'DS Nyström AB', country: 'SE' },
//   { name: 'Salkhallens Naprapatklinik AB', country: 'SE' },
//   { name: 'Ecf Karlskrona Retail AB', country: 'SE' },
//   { name: 'CareReal NSF III Falkenberg 1 AB', country: 'SE' },
//   { name: 'Fastighetsbolaget Norden Kalmar AB', country: 'SE' },
//   { name: 'KB Platzer Krokslätt 148:13', country: 'SE' },
//   { name: 'Oiger VE-mästaren AB', country: 'SE' },
//   { name: 'SEPARK Östersund Särimner 1 AB', country: 'SE' },
//   { name: 'Evolv Teknikern AB', country: 'SE' },
//   { name: 'Oiger Danmarks Säby 12:3 AB', country: 'SE' },
//   { name: 'Centrumbostäder i Skara AB', country: 'SE' },
//   { name: 'Invela Bussen 6 AB', country: 'SE' },
//   { name: 'Oiger Visblomman AB', country: 'SE' },
//   { name: 'NIP Living Upplands-Bro Brogård 1:169 AB', country: 'SE' },
//   { name: 'AB Stockholms Rehabklinik Kista', country: 'SE' },
//   { name: 'Nordic Income Fund CareReal Stockholm 1 AB', country: 'SE' },
//   { name: 'Barings Core Fund Vanda AB', country: 'SE' },
//   { name: 'Naprapatlabbet Sverige AB', country: 'SE' },
//   { name: 'Rygg och Ledkliniken i Väst AB', country: 'SE' },
//   { name: 'STEKLARNA ROGASKA d.o.o.', country: 'SI' },
//   { name: 'Kings Bay AS', country: 'SJ' },
//   { name: 'Tatra banka, a.s.', country: 'SK' },
//   { name: 'Unknown', country: 'Unknown' },
// ];

// export const products: Product[] = [
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site - E.Commerce',
//     productItem: 'E-Commerce'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site - Forms',
//     productItem: 'Web Forms'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site -Homebuilders Association Userguide',
//     productItem: 'Homebuilders Association Userguide'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site- External Users-(Admin)',
//     productItem: 'External Users-(Admin)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-3. Part',
//     productItem: 'Digital Signing'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Checklists App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Checklists Pocketlink'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Construction Site-App (Sub)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Construction Site-App_Documentation'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Consumption App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Crew List App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Crew List Subcontractor App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Deviation App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Flow App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Forms App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Hour Registration App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Inspection App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Quality Assurance App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Risk Analysis App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Survey App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-App',
//     productItem: 'Tasks App'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Bim Deviation',
//     productItem: 'Bim Deviation'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Budget',
//     productItem: 'Construction Site-Budget_Budget'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Building Application Dictionary',
//     productItem: 'Building Application Dictionary'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Building Application Forms',
//     productItem: 'Building Application Forms'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Byggsøk',
//     productItem: 'Byggsøk'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Checklists',
//     productItem: 'Construction Site-Checklists'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Consortium',
//     productItem: 'Consortium'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Consortium',
//     productItem: 'HSE / HMS (English)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Crew List',
//     productItem: 'Crew List'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Crew List',
//     productItem: 'Crew List Hour Registration'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Customer Sharing',
//     productItem: 'Customer Sharing'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Deviation',
//     productItem: 'Deviation Collaboration'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-External Users-(Users)',
//     productItem: 'External Users-(Users)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Fdv -Nøkkelen',
//     productItem: 'FDV -Nøkkelen'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Health, Safety, Environment (Hse)',
//     productItem: 'HSE'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Hellvik Hus Faginnhold',
//     productItem: 'Hellvik Hus Faginnhold'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Inspection',
//     productItem: 'Inspection'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Integrations',
//     productItem: 'Brødrene Dahl - Egen Frontside/Digit'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Integrations',
//     productItem: 'Superoffice Api'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Invoice',
//     productItem: 'Construction Site-Invoice_Invoice'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Invoice',
//     productItem: 'EHF'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Kalkulasjonsnøkkelen',
//     productItem: 'Kalkulasjonsnøkkelen'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Ns-Contracts',
//     productItem: 'NS -Contracts'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Offer',
//     productItem: 'Offer'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Offer',
//     productItem: 'Offer (Basic)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Personell',
//     productItem: 'Personell'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Progress planner',
//     productItem: 'Construction Site-Progress Planner (Sub)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Project Economy',
//     productItem: 'Project Economy'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Quality Assurance (Qa)',
//     productItem: 'Quality Assurance'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Resource Planner',
//     productItem: 'Resource Planner'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Risk Analysis',
//     productItem: 'Risk Analysis'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Routines',
//     productItem: 'Boligpakka'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Routines',
//     productItem: 'Electro'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Routines',
//     productItem: 'GDPR'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Routines',
//     productItem: 'Quality Assurance Routines'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site-Routines',
//     productItem: 'Routines'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction Site.Byggekortleser',
//     productItem: 'Byggekortleser'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Hour Registration',
//     productItem: 'Construction Site-Hour Registration_Consumption'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Hour Registration',
//     productItem: 'Construction site-Hour Registration (Sub)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Hour Registration',
//     productItem: 'Holiday & Abcense'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Hour Registration',
//     productItem: 'Hour Registration'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Order Management',
//     productItem: 'Construction Site-Order Management'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Vehicle Management',
//     productItem: 'Construction Site-Veichle Management - GPS Tracker'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Vehicle Management',
//     productItem: 'Construction site-Vehicle Management'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Vehicle Management',
//     productItem: 'Construction site-Vehicle Management (Sub)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Construction site-Vehicle Management',
//     productItem: 'E-toll'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'EG Construction Site',
//     productItem: 'Boligprodusentenes Styringssystem'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'EG Construction Site',
//     productItem: 'EG Construction Site'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'EG Construction Site',
//     productItem: 'EG Construction Site (Sub)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'EG Construction Site (Main)',
//     productItem: 'EG Construction Site (Main)'
//   },
//   {
//     businessUnit: 'EG Construction',
//     mainProduct: 'EG Construction Site',
//     subProduct: 'Smart Hms/Ks Malpakke Tømrerarbeider',
//     productItem: 'Smart Hms/Ks Malpakke Tømrerarbeider'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'COLLECT_Data collection',
//     productItem: 'COLLECT_Data collection (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'COLLECT_Meta data collection',
//     productItem: 'COLLECT_Meta data collection (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'COLLECT_Meta data collection',
//     productItem: 'DegreeDays'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'COLLECT_Meta data collection',
//     productItem: 'SMHI'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_Data export',
//     productItem: 'Custom export'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_Data export',
//     productItem: 'Standard export'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_Mestro API',
//     productItem: 'API Read'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_Mestro API',
//     productItem: 'API Write'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_Mestro API',
//     productItem: 'CONNECT_Mestro API (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_System integration',
//     productItem: 'CONNECT_System integration (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_System integration',
//     productItem: 'Economy system'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_System integration',
//     productItem: 'Property system'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'CONNECT_System integration',
//     productItem: 'Tenant system'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'EG Mestro (Main)',
//     productItem: 'EG Mestro (Main)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Input APP',
//     productItem: 'Input app'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Mestro PM',
//     productItem: 'PM_Property'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Mestro PM',
//     productItem: 'VIEW_Mestro PM (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Basic',
//     productItem: 'VIEW_Portal Basic (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Collect',
//     productItem: 'VIEW_Portal Collect'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Energy Analysis',
//     productItem: 'Report_EPC Boverket [add-on]'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Energy Analysis',
//     productItem: 'VIEW_Portal Energy Analysis (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Finance',
//     productItem: 'VIEW_Portal Finance (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Portal Sustainability',
//     productItem: 'VIEW_Portal Sustainability (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Reports',
//     productItem: 'Report_Administration'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Mestro',
//     subProduct: 'VIEW_Reports',
//     productItem: 'VIEW_Reports (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EG Optima',
//     subProduct: 'EG Optima (Main)',
//     productItem: 'EG Optima (Main)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Administration',
//     productItem: 'Administration (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Alarms',
//     productItem: 'Alarms'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Costs',
//     productItem: 'Cost factor management'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Data transfers and subscriptions',
//     productItem: 'Data transfers'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Data transfers and subscriptions',
//     productItem: 'Data transfers and subscriptions (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Data transfers and subscriptions',
//     productItem: 'Subscriptions'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'EMS_Reporting',
//     productItem: 'EMS_Reporting (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'EnerKey (main)',
//     productItem: 'EnerKey (main)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Energy management',
//     productItem: 'Actions and comments'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Energy management',
//     productItem: 'Energy management (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Energy management',
//     productItem: 'Targets'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'External API',
//     productItem: 'External API (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'General',
//     productItem: 'Identity provider'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Ines',
//     productItem: 'Analysis'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Measurements',
//     productItem: 'Manual measurements'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Measurements',
//     productItem: 'Measurements (sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Measurements',
//     productItem: 'Measurements and calculations'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Measurements',
//     productItem: 'Virtual meters'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Sustainability',
//     productItem: 'Sustainability reporting'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Sustainability and Energy Manager',
//     productItem: 'Sustainability and Energy Manager'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey',
//     subProduct: 'Third Party Services',
//     productItem: 'Third party and partner services fees'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey Invoicing Services',
//     subProduct: 'Invoice Distribution Service',
//     productItem: 'Invoice Distribution Service, Legacy'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'EnerKey Invoicing Services',
//     subProduct: 'Invoice Validation Service',
//     productItem: 'Invoice Validation Service, Legacy'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'EG Omega DAQ',
//     productItem: 'Import Drivers'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'EG Omega DAQ',
//     productItem: 'Omega DAQ Core'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'EG Omega IoT',
//     productItem: 'Omega IoT Core'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega EMS',
//     productItem: 'Economics and Emissions'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega EMS',
//     productItem: 'Jira License'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega EMS',
//     productItem: 'Omega EMS (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega EMS',
//     productItem: 'Omega EMS API'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega EMS',
//     productItem: 'Omega EMS Core'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega Mobile',
//     productItem: 'Omega Merge'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Omega',
//     subProduct: 'Omega Mobile',
//     productItem: 'Omega Mobile App'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Addition data collection cost',
//     productItem: 'Additional data collection cost - Elhub'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Addition data collection cost',
//     productItem: 'Additional data collection cost - Fortum'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Optima (Main)',
//     productItem: 'Optima (Main)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Optima Economy',
//     productItem: 'Optima Economy (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Optima Energy',
//     productItem: 'Optima Energy (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Optima',
//     subProduct: 'Optima Environment',
//     productItem: 'Optima Environment (Sub)'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Other',
//     subProduct: 'Other',
//     productItem: 'Other'
//   },
//   {
//     businessUnit: 'EG Energy Management Systems',
//     mainProduct: 'Unknown',
//     subProduct: 'Unknown',
//     productItem: 'Unknown'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare (Main)',
//     productItem: 'CheckWare (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Clinician Tools',
//     productItem: 'Clinic Insight'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Clinician Tools',
//     productItem: 'Clinician Insight'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Clinician Tools',
//     productItem: 'Treatment Roles'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Designer Tools',
//     productItem: 'CheckWare Studio'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Designer Tools',
//     productItem: 'Content Designer'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Designer Tools',
//     productItem: 'Export Template Designer'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Designer Tools',
//     productItem: 'Health Service Designer'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Designer Tools',
//     productItem: 'Program Designer'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment  PTSS-10G'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment 15D'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment 5-15R-Parent 5-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment 5-15R-Teacher'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ABC-2-C'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-ASR'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-BPM-P'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-BPM-T'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-BPM-Y'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-C-TRF'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-CBCL/1½-5'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-CBCL/6-18'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-TRF'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASEBA-YSR'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-12md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-18md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-24md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-27md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-36md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-42md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-48md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-54md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-60md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-6md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQ 2e-8md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-12md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-24md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-36md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-48md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-60md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ASQSE-6md'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment AnTI'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment BAI'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment BARI'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment BDI-II'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment BYI-II'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment Brief IPQ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment CAS-1'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment CIA'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment CSQ-8-Child Services (Parent Rated)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment CSSRI-EU'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DAS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DIP-Q'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DIVA-5'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DRS15-v3'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DTCQ-Alcohol'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment DTCQ-Drugs'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment EDE-Q 6.0'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment EDE-QS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment EPDS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ERIS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment EssenCES'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment GADS-R'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment HADS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment HRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment IIP-32'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment IIP-64'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment IPDS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ISI'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MADRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MCQ-30'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MDD-S'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MINI 7.0.2'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MINI 7.0.2 SCREEN'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment MWQ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment NBRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment OCD-S'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PANSS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PBRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PDS-ICD-11'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PDSQ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment PTSD-S'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SAPAS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SCAS-C'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SCAS-P'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SCID-5-KV'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SCID-5-PF'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SCL-90-R'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-11-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-4-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-IS-S18+'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-P2-4'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-P4-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-P4-17-FU'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-S11-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-S11-17-FU'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-T4-17'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SDQ-T4-17-FU'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SPAI-C'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SPRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment SSQ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment TCQ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment TFI'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment WAI-C-S'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment WAI-T-S'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment WAIS-IV'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment Y-BOCS-2ed'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment Y-BOCS-I Intervju'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment Y-BOCS-II'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment YBOCSCL'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment YMRS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment Yale-Brown Obsessive Compulsive Scale - Self Report'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Licensed Content',
//     productItem: 'CW Assessment ÖMPSQ-SF'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Assessments & Measures'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Consent'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Goals & Activities'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Personal Diary'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Programs'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Respondent Insight'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Secure Messages'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare Respondent Tools',
//     productItem: 'Treatment Adapted Content'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare SMS',
//     productItem: 'SMS gateway'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'CheckWare System Management Tools',
//     productItem: 'Authentication & Methods'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'Hosting Services',
//     productItem: 'Hosting Tier'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'Hosting Services',
//     productItem: 'Test Environment'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Clinician ID-Provider'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Code Portal'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Demographics Lookup Adapter'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Partner API'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Portal Adapter'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Remote Scoring Adapter'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'CheckWare',
//     subProduct: 'User & Integration Interfaces',
//     productItem: 'Self-registration'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'Behandlerbooking - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'ClinicCare Web (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'ClinicCare Web, SMS passcode'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'E-faktura - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'EDI Postkasse - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'SMS Service - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'ClinicCare Web',
//     productItem: 'Stamkort - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'Creditcard - ClinicCare Web',
//     productItem: 'Creditcard - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'Dokumentation - ClinicCare Web',
//     productItem: 'Dokumentation - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'Journal - ClinicCare Web',
//     productItem: 'Journal - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'Kalender - ClinicCare Web',
//     productItem: 'Kalender - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Web',
//     subProduct: 'Regnskab - ClinicCare Web',
//     productItem: 'Regnskab - ClinicCare Web'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Behandlerbooking - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'ClinicCare Windows (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Danmarkregninger - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'E-faktura - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'EDI Postkasse - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Hosting SQL - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Kortlæser - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'SMS Service - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Stamkort - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'ClinicCare Windows',
//     productItem: 'Sygesikringregninger - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'Creditcard - ClinicCare Windows',
//     productItem: 'Creditcard - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'Dokumentation - ClinicCare Windows',
//     productItem: 'Dokumentation - ClinicCare Windows (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'Journal - ClinicCare Windows',
//     productItem: 'Journal - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'Kalender - ClinicCare Windows',
//     productItem: 'Kalender - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'ClinicCare Windows',
//     subProduct: 'Netværk - ClinicCare Windows',
//     productItem: 'Netværk - ClinicCare Windows'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Backup service - EG Clinea',
//     productItem: 'NAS backup - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Backup service - EG Clinea',
//     productItem: 'System backup - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Clinea Online - EG Clinea',
//     productItem: 'Clinea Online'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Clinea Online - EG Clinea',
//     productItem: 'Clinea Online - EG Clinea (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Clinea Online - EG Clinea',
//     productItem: 'EG Clinea Online Client - Clinea Online - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'E-boks - EG Clinea',
//     productItem: 'Mit.dk - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EDI - EG Clinea',
//     productItem: 'EDI - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Ankomstterminal - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Audiometri - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'EG Clinea (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Integration - Dankort - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Integration - Finans - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Integration - Sentinel - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Katarakt - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'LPR - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Service - SMS - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Tale til notat - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'Vaccination - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea',
//     productItem: 'iPad - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'EG Clinea (Main)',
//     productItem: 'EG Clinea (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Hardware service - EG Clinea',
//     productItem: 'Hardware service - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Hardware service - EG Clinea',
//     productItem: 'Internet/Firewall/VPN - Hardware service - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Hjemmearbejdsplads - EG Clinea',
//     productItem: 'Hjemmearbejdsplads - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Hjemmearbejdsplads - EG Clinea',
//     productItem: 'Hjemmearbejdsplads - EG Clinea (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Hjemmeside - EG Clinea',
//     productItem: 'Hjemmeside - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Office 365 - EG Clinea',
//     productItem: 'Office 365 - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Sikker mail - EG Clinea',
//     productItem: 'Sikker mail - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Sikkerhed service - EG Clinea',
//     productItem: 'Sikkerhed service - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Telefoniservice Hosted - EG Clinea',
//     productItem: 'Telefoniservice Hosted - EG Clinea'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Clinea',
//     subProduct: 'Telefoniservice OnPrem - EG Clinea',
//     productItem: 'Telefoniservice OnPrem - EG Clinea (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental',
//     subProduct: 'EG Dental Basis',
//     productItem: 'EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Backup service - EG Dental',
//     productItem: 'Backup service - EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'E-boks - EG Dental',
//     productItem: 'E-boks - EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'EG Dental - Legacy',
//     productItem: 'EG Dental - Legacy (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'EG Dental - Legacy',
//     productItem: 'Tilkald - EG Dental'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Hardware service - EG Dental',
//     productItem: 'Hardware service - EG Dental'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Hardware service - EG Dental',
//     productItem: 'Hardware service - EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Hjemmeside - EG Dental',
//     productItem: 'Hjemmeside - EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Telefoniservice Hosted - EG Dental',
//     productItem: 'Telefoniservice Hosted - EG Dental'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Dental - Legacy',
//     subProduct: 'Telefoniservice Hosted - EG Dental',
//     productItem: 'Telefoniservice Hosted - EG Dental (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG Healthcare specialløsninger (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, CPR, Nasure'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, Databoks Secure'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, Den dynamiske blanket, MedCom'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, FMK, Nasure'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, Finans'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, Hostingaftale, Folkekirkens Nødhjælp'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, Overvågning server, Skodsborg Fysioterapi'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, SDN, Nasure'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Healthcare specialløsninger',
//     subProduct: 'EG Healthcare specialløsninger',
//     productItem: 'EG, YO service, PLSP'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Lægevagt',
//     subProduct: 'EG Lægevagt',
//     productItem: 'EG Lægevagt'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG Lægevagt',
//     subProduct: 'EG Lægevagt (Main)',
//     productItem: 'EG Lægevagt (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Ankomstterminal - EG WinPLC',
//     productItem: 'Ankomstterminal - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Backup service - EG WinPLC',
//     productItem: 'Backup service - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Backup service - EG WinPLC',
//     productItem: 'NAS backup - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EDI - EG WinPLC',
//     productItem: 'EDI - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Beskeder - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'FMK - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - Audiometer - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - Dankort - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - EKG - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - LFU - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - Sentinel - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Integration - Tympanometer - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Kalender - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC',
//     productItem: 'Tale til notat - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'EG WinPLC (Main)',
//     productItem: 'EG WinPLC (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Hardware service - EG WinPLC',
//     productItem: 'Hardware service - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Hjemmearbejdsplads - EG WinPLC',
//     productItem: 'Hjemmearbejdsplads - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Hjemmearbejdsplads - EG WinPLC',
//     productItem: 'Hjemmearbejdsplads - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Hjemmeside - EG WinPLC',
//     productItem: 'Hjemmeside - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Sikkerhed service - EG WinPLC',
//     productItem: 'Sikkerhed service - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Telefoniservice Hosted - EG WinPLC',
//     productItem: 'Telefoniservice Hosted - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Telefoniservice OnPrem - EG WinPLC',
//     productItem: 'Telefoniservice OnPrem - EG WinPLC'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'EG WinPLC',
//     subProduct: 'Telefoniservice OnPrem - EG WinPLC',
//     productItem: 'Telefoniservice OnPrem - EG WinPLC (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Global Items',
//     subProduct: 'Global Items',
//     productItem: 'Global Items'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'Handel',
//     productItem: 'Handel'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'Hano (main)',
//     productItem: 'Hano (main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'Kjedeløsning',
//     productItem: 'Kjedeløsning'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'EHF Abonnement'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Fileksport til regnskapssystem'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Forsikringsmodul'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Hano API Grensesnitt'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Hano SMS'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'KID'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'On-time'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'On-time (sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Online booking'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Privera Eksport'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hano',
//     subProduct: 'On-time',
//     productItem: 'Søk i Telefonkatalogen'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Hardware',
//     subProduct: 'Hardware',
//     productItem: 'Hardware'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc',
//     subProduct: 'Infodoc (Main)',
//     productItem: 'Infodoc (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc',
//     subProduct: 'Infodoc EPJ',
//     productItem: 'Infodoc EPJ (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc',
//     subProduct: 'Infodoc Third Parties',
//     productItem: 'Infodoc Buypass'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc',
//     subProduct: 'Infodoc Third Parties',
//     productItem: 'Infodoc Third Parties (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc',
//     subProduct: 'Integrasjoner',
//     productItem: 'Integrasjoner (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc OnPrem',
//     subProduct: 'Infodoc OnPrem (Main)',
//     productItem: 'Infodoc OnPrem (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc OnPrem',
//     subProduct: 'Infodoc OnPrem EPJ',
//     productItem: 'Infodoc OnPrem EPJ (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Infodoc OnPrem',
//     subProduct: 'Infodoc OnPrem EPJ',
//     productItem: 'Integrasjon'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Microsoft',
//     subProduct: 'Microsoft Office 365',
//     productItem: 'Microsoft 365 Business'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Other',
//     subProduct: 'Other',
//     productItem: 'Other'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 (Main)',
//     productItem: 'PS360 (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'Digicare'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'Feedback'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'HelseNorge'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'PS360 EPJ (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'PS360 Journal'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'PS360 Notifications'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'Patientportal API'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'VOIP'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 EPJ',
//     productItem: 'Video'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 External Services',
//     productItem: 'PS360 Hosting'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Integrations',
//     productItem: 'Exorlive'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Integrations',
//     productItem: 'PS360 Integrations (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Integrations',
//     productItem: 'PS360 Royalty'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Integrations',
//     productItem: 'Spirare/Welch Allyn'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Integrations',
//     productItem: 'Zafena'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Third Parties',
//     productItem: 'PS360 Buypass'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'PS360',
//     subProduct: 'PS360 Third Parties',
//     productItem: 'PS360 Third Parties (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'SystemX',
//     subProduct: 'SystemX (Main)',
//     productItem: 'SystemX (Main)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'SystemX',
//     subProduct: 'SystemX Sub',
//     productItem: 'SystemX EPJ'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'SystemX',
//     subProduct: 'SystemX Sub',
//     productItem: 'SystemX Sub (Sub)'
//   },
//   {
//     businessUnit: 'EG Healthcare',
//     mainProduct: 'Unknown',
//     subProduct: 'Unknown',
//     productItem: 'Unknown'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Fore',
//     subProduct: 'Fore Asset',
//     productItem: 'Asset'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Fore',
//     subProduct: 'Fore Project',
//     productItem: 'Arena'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Fore',
//     subProduct: 'Fore Project',
//     productItem: 'Fore Project (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Fore',
//     subProduct: 'Fore Project',
//     productItem: 'Hola'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Fore',
//     subProduct: 'Fore Project',
//     productItem: 'Rola'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'EG Optimaze (main)',
//     productItem: 'EG Optimaze (main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Channel',
//     productItem: 'Channel'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Contracts',
//     productItem: 'Contracts'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Financial Management',
//     productItem: 'Moment Green'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Financial Management',
//     productItem: 'Optimaze Financial Management (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze IWMS',
//     productItem: 'Granlund Manager'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze IWMS',
//     productItem: 'Modelspace'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze IWMS',
//     productItem: 'Scudo Pro'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Integrations',
//     productItem: 'Optimaze Integrations'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Lease Management',
//     productItem: 'Optimaze Lease Management (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Lease Management',
//     productItem: 'PM IFRS'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Lease Management',
//     productItem: 'Passage'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Panorama',
//     productItem: 'Panorama'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Portfolio Management',
//     productItem: 'Moment Tila'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Portfolio Management',
//     productItem: 'Optimaze Portfolio Management (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Scenario',
//     productItem: 'Scenario'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Space Management',
//     productItem: 'Optimaze Space Management (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Optimaze',
//     subProduct: 'Optimaze Space Management',
//     productItem: 'RapalStudio'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG ServiceBook',
//     subProduct: 'ServiceBook',
//     productItem: 'ServiceBook (Sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG ServiceBook',
//     subProduct: 'ServiceBook (Main)',
//     productItem: 'ServiceBook (Main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Worksense',
//     subProduct: 'EG Worksense (main)',
//     productItem: 'EG Worksense (main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Worksense',
//     subProduct: 'Worksense Smart Office Solution',
//     productItem: 'IoT Sensors (Devices)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Worksense',
//     subProduct: 'Worksense Smart Office Solution',
//     productItem: 'Worksense Smart Office solution (sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Worksense',
//     subProduct: 'Worksense Smart Office Solution',
//     productItem: 'Worksense reporting'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'EG Worksense',
//     subProduct: 'Worksense Space Utlization Study',
//     productItem: 'Active'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Facilit FDVU',
//     subProduct: 'Facilit FDVU',
//     productItem: 'FDV dokumentation'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Facilit FDVU',
//     subProduct: 'Facilit FDVU',
//     productItem: 'Facilit FDVU (Sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Facilit FDVU',
//     subProduct: 'Facilit FDVU',
//     productItem: 'Helpdesk'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Facilit FDVU',
//     subProduct: 'Facilit FDVU',
//     productItem: 'Integrations'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Facilit FDVU',
//     subProduct: 'Facilit FDVU (Main)',
//     productItem: 'Facilit FDVU (Main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'LYDIA',
//     subProduct: 'LYDIA',
//     productItem: 'LYDIA (Sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'LYDIA',
//     subProduct: 'LYDIA (Main)',
//     productItem: 'LYDIA (Main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'LYDIA',
//     subProduct: 'LYDIA Apps',
//     productItem: 'LYDIA Apps (Sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Access management',
//     productItem: 'MM Adjustable user roles, data model and online help'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Access management',
//     productItem: 'MM Single sign on, Import API for organisations and employees'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Asset management',
//     productItem: 'MM Asset management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM BIM and digital delivery'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM Building archive'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM Cranes and harbour equipment'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM GIS'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM Interactive drawing'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM Oil distribution equipment'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM QR code and ITAGSYS'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Building archive',
//     productItem: 'MM Transmissions line and HV equipment (KKS)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Cleaning management',
//     productItem: 'MM Cleaning management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Condition assessment and maintenance needs',
//     productItem: 'MM Condition assessment and maintenance needs'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Condition assessment and maintenance needs',
//     productItem: 'MM Maintenance model'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Condition assessment and maintenance needs',
//     productItem: 'MM Sensor system integrations'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Cultural Value Management',
//     productItem: 'MM Cultural value management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Dashboard and My page',
//     productItem: 'MM Dashboard and My page'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Document management',
//     productItem: 'MM Document management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Energy management',
//     productItem: 'MM Energy management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Energy management',
//     productItem: 'MM Enerkey addon'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Environmental management',
//     productItem: 'MM Environmental management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Finance management',
//     productItem: 'MM Finance management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Finance management',
//     productItem: 'MM Invoicing to finance system'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Finance management',
//     productItem: 'MM Purchase orders, transactions and electronic invoices integration for finance system'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Fire Safety Management',
//     productItem: 'MM Fire Safety Management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Health and Safety Management',
//     productItem: 'MM Health and Safety Management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Helpdesk / service management',
//     productItem: 'MM Facility App'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Helpdesk / service management',
//     productItem: 'MM Helpdesk / service management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Helpdesk / service management',
//     productItem: 'MM Helpdesk App'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Human resources',
//     productItem: 'MM Human resources'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM MainManager basic solution',
//     productItem: 'MM MainManager basic solution'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM MainManager basic solution',
//     productItem: 'MM Standard webservices and queue/bus logic'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Operation and maintenance',
//     productItem: 'MM Checklists and questionnaires'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Operation and maintenance',
//     productItem: 'MM Comdia tender portal'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Operation and maintenance',
//     productItem: 'MM Operation and maintenance'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Operation and maintenance',
//     productItem: 'MM Transmission and delivery interruptions'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Project management',
//     productItem: 'MM Project management and project web'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Property management',
//     productItem: 'MM Property management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Property management',
//     productItem: 'MM Room booking and catering'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Space management',
//     productItem: 'MM Space management'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MM Universal design',
//     productItem: 'MM Universal design'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'MainManager',
//     subProduct: 'MainManager (Main)',
//     productItem: 'MainManager (Main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Other',
//     subProduct: 'Other',
//     productItem: 'Other'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Uni Eiendom',
//     subProduct: 'Uni Eiendom',
//     productItem: 'Uni Eiendom (Sub)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Uni Eiendom',
//     subProduct: 'Uni Eiendom (Main)',
//     productItem: 'Uni Eiendom (Main)'
//   },
//   {
//     businessUnit: 'Facility Management',
//     mainProduct: 'Unknown',
//     subProduct: 'Unknown',
//     productItem: 'Unknown'
//   },
// ];

// // ===== ADAPTERS FOR BACKWARD COMPATIBILITY =====

// // DIM_PRODUCT adapter
// export const DIM_PRODUCT: DimProduct[] = products.map((p, index) => ({
//   Product_Key: index + 1,
//   Business_Unit: p.businessUnit,
//   Main_Product_Name: p.mainProduct,
//   Sub_Product_Name: p.subProduct,
//   Product_Item_Name: p.productItem,
//   GCOAERP: 'Subscription' // Default
// }));

// // DIM_CUSTOMER adapter
// export const DIM_CUSTOMER: DimCustomer[] = customers.map((c, index) => ({
//   Customer_Key: 1000 + index,
//   Account_Name: c.name,
//   Country_Code: c.country
// }));

// // DIM_GEOGRAPHY adapter
// export const DIM_GEOGRAPHY: DimGeography[] = countries.map((c, index) => {
//   // Map code to full name if possible or just use code
//   const nameMap: Record<string, string> = {
//     'NO': 'Norway', 'SE': 'Sweden', 'DK': 'Denmark', 'FI': 'Finland',
//     'DE': 'Germany', 'UK': 'United Kingdom', 'US': 'United States',
//     'PL': 'Poland', 'NL': 'Netherlands', 'FR': 'France', 'ES': 'Spain',
//     'BE': 'Belgium', 'CH': 'Switzerland', 'EE': 'Estonia',
//     'IE': 'Ireland', 'IS': 'Iceland', 'IT': 'Italy', 'JP': 'Japan',
//     'LT': 'Lithuania', 'LU': 'Luxembourg', 'LV': 'Latvia',
//     'RO': 'Romania', 'SI': 'Slovenia', 'SK': 'Slovakia'
//   };
//   return {
//     Country_Key: index + 1,
//     Country_Code: c.code,
//     Country: nameMap[c.code] || c.code,
//     Region: 'EMEA'
//   };
// });

// // DIM_DATE Generator
// export const DIM_DATE: DimDate[] = [];
// const startDate = new Date(2023, 0, 1);
// const endDate = new Date(2026, 11, 31);
// const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// for (let d = new Date(startDate); d <= endDate; d.setMonth(d.getMonth() + 1)) {
//   const y = d.getFullYear();
//   const m = d.getMonth();
//   const dateKeyVal = y * 100 + (m + 1); // YYYYMM format

//   DIM_DATE.push({
//     Date_Key: dateKeyVal,
//     Date: new Date(d),
//     Year: y,
//     Month: monthNames[m],
//     Month_Number: m + 1,
//     Quarter: `Q${Math.floor(m / 3) + 1}`
//   });
// }

// // Helpers
// export function getCustomerByKey(key: number): DimCustomer | undefined {
//   return DIM_CUSTOMER.find(c => c.Customer_Key === key);
// }

// export function getProductByKey(key: number): DimProduct | undefined {
//   return DIM_PRODUCT.find(p => p.Product_Key === key);
// }

// export function getProductsByMainProductName(name: string): DimProduct[] {
//   return DIM_PRODUCT.filter(p => p.Main_Product_Name === name);
// }
