// Ganti dengan data asli sebelum dipublikasikan
export const WA = '6280000000000'
export const wa = (msg = 'Halo AURORA, saya ingin konsultasi perjalanan.') => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
export const nav = [['Home','home'],['Destinations','destinations'],['Packages','packages'],['About Us','about'],['Contact','contact']]
export const destinations = [
 ['Reykjavik','Iceland','Lava fields, hot springs and dark skies close to the city.','reykjavik'],
 ['Tromsø','Norway','Fjords and mountains under the auroral oval.','tromso'],
 ['Rovaniemi','Finland','Snowy forests, husky rides and glass cabins.','rovaniemi'],
 ['Abisko','Sweden','A quiet valley known for its clear winter skies.','abisko'],
]
export const packages = [
 ['Aurora Discovery','Tromsø, Norway','5 days / 4 nights','Rp 34.900.000','tromso'],
 ['Lapland Experience','Rovaniemi, Finland','6 days / 5 nights','Rp 39.500.000','rovaniemi'],
 ['Iceland Adventure','Reykjavik, Iceland','7 days / 6 nights','Rp 45.900.000','reykjavik'],
]
// CONTOH rincian paket, ganti dengan rincian asli
export const details = {
 'Aurora Discovery': { includes: ['4 nights hotel','2 aurora hunting trips','Airport transfer','Local guide'], days: ['Arrive in Tromsø','Fjord tour and aurora hunt','Free day','Second aurora hunt','Departure'] },
 'Lapland Experience': { includes: ['5 nights stay','Husky sled ride','3 aurora nights','Winter gear'], days: ['Arrive in Rovaniemi','Arctic Circle visit','Husky ride','Snow forest and aurora','Free day','Departure'] },
 'Iceland Adventure': { includes: ['6 nights hotel','Golden Circle tour','Hot spring entry','3 aurora trips'], days: ['Arrive in Reykjavik','Golden Circle','South coast','Hot spring','Aurora hunt','Free day','Departure'] },
}
export const extra = {
 Reykjavik: { pos: '64.15° N, 21.94° W', tags: ['Lava fields','Hot springs','City lights'] },
 'Tromsø': { pos: '69.65° N, 18.96° E', tags: ['Fjords','Mountains','Auroral oval'] },
 Rovaniemi: { pos: '66.50° N, 25.73° E', tags: ['Arctic Circle','Husky rides','Glass cabins'] },
 Abisko: { pos: '68.35° N, 18.83° E', tags: ['National park','Clear skies','Quiet valley'] },
}
// Fakta singkat destinasi; suhu adalah perkiraan umum musim dingin
export const facts = {
 Reykjavik: ['Sep – Apr','-3 to 3 °C','7 days'], 'Tromsø': ['Sep – Mar','-7 to 1 °C','5 days'],
 Rovaniemi: ['Sep – Mar','-15 to -5 °C','6 days'], Abisko: ['Sep – Mar','-15 to -5 °C','4 days'],
}
export const faqs = [
 ['Is an aurora sighting guaranteed?','No. The aurora is a natural event that depends on solar activity and clear, dark skies. Staying several nights improves your chances.'],
 ['When is the best time to go?','Roughly September to March, when nights in the Arctic are long and dark.'],
 ['Do Indonesian travellers need a visa?','Yes. Iceland, Norway, Finland and Sweden are in the Schengen Area, so apply for a Schengen visa well ahead of your trip.'],
 ['What should I wear?','Warm layers, a windproof and waterproof outer layer, insulated boots, gloves and a hat.'],
]
// CONTOH rincian tambahan, ganti dengan data asli
export const more = {
 'Aurora Discovery': { about: 'A short, focused trip for a first meeting with the Northern Lights among fjords and snowy peaks.', stay: '3-star city hotel', group: 'Up to 12', level: 'Easy', excludes: ['International flights','Schengen visa','Travel insurance','Personal expenses'] },
 'Lapland Experience': { about: 'Snow forests, huskies and the Arctic Circle, with three evenings set aside for aurora watching.', stay: 'Hotel and cabin', group: 'Up to 10', level: 'Easy to moderate', excludes: ['International flights','Schengen visa','Travel insurance','Lunches'] },
 'Iceland Adventure': { about: 'Waterfalls, hot springs and the south coast by day, the aurora by night.', stay: '3-star hotel', group: 'Up to 12', level: 'Moderate', excludes: ['International flights','Schengen visa','Travel insurance','Dinners'] },
}
// CONTOH dua paket tambahan
packages.push(['Abisko Clear Skies','Abisko, Sweden','4 days / 3 nights','Rp 31.900.000','abisko'], ['Nordic Grand Journey','Tromsø to Abisko','9 days / 8 nights','Rp 62.500.000','tromso'])
details['Abisko Clear Skies'] = { includes: ['3 nights stay','2 aurora evenings','Station transfer','Local guide'], days: ['Arrive in Abisko','National park walk and aurora watch','Snowshoe trail and aurora watch','Departure'] }
details['Nordic Grand Journey'] = { includes: ['8 nights stay','4 aurora evenings','Tromsø to Abisko transfer','Local guides'], days: ['Arrive in Tromsø','City and fjords','Aurora hunt','Free day','Travel to Abisko','National park','Aurora watch','Free day','Departure'] }
more['Abisko Clear Skies'] = { about: 'A compact trip to a quiet valley known for its clear winter skies.', stay: 'Mountain lodge', group: 'Up to 8', level: 'Easy', excludes: ['International flights','Schengen visa','Travel insurance','Dinners'] }
more['Nordic Grand Journey'] = { about: 'Two countries in one trip: Norwegian fjords first, then the calm skies of Swedish Lapland.', stay: '3-star hotel and lodge', group: 'Up to 10', level: 'Moderate', excludes: ['International flights','Schengen visa','Travel insurance','Personal expenses'] }
