/* Edit this file to personalize the invitation. All asset paths are relative. */
window.INVITATION = {
  dateBS: { ne: '८ माघ २०८३', en: '8 Magh 2083' },
  // Verified BS 2083-10-08 = Friday, 2027-01-22. Explicit Nepal offset.
  weddingStart: '2027-01-22T11:00:00+05:45',
  receptionStart: '2027-01-22T17:00:00+05:45',
  dateSources: ['https://portal.tu.edu.np/downloads/FinalTUCalendar2083_2026_04_24_12_21_17.pdf', 'https://www.englishtonepali.com/date-bs/2083-10-8'],
  fullNames: {groom: {ne: 'दिलिप सापकोटा', en: 'Dilip Sapkota'}, bride: {ne: 'सरु ढकाल', en: 'Saru Dhakal'}},
  groom: { ne: 'दिलिप', en: 'Dilip' }, bride: { ne: 'सरु', en: 'Saru' },
  groomParents: { ne: ['धर्मराज सापकोटा', 'मनरुपा सापकोटा'], en: ['Dharmaraj Sapkota', 'Manrupa Sapkota'] },
  brideParents: { ne: ['एक नारायण ढकाल', 'माया देवी ढकाल'], en: ['Ak Narayan Dhakal', 'Maya Devi Dhakal'] },
  venues: {
    wedding: { ne: 'सिद्धार्थ होटल', en: 'Siddhartha Hotel', address: {ne: 'नारायणगढ, चितवन', en: 'Narayangarh, Chitwan'}, coordinates: [27.6916476,84.4141784], map: 'https://www.google.com/maps/dir//Siddhartha+Hotel,+3+New+Rd,+Bharatpur,+Bagmati+Province+44200,+Nepal/@-33.8554591,151.0375424,5267m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3994fb0026b9ec8f:0xc9af54752119ac26!2m2!1d84.4141784!2d27.6916476?hl=en&entry=ttu' },
    reception: { ne: 'ग्यालेक्सी गार्डेन रिसोर्ट', en: 'Galaxy Garden Resort', address: {ne: 'यज्ञपुरी, भरतपुर–४, चितवन', en: 'Yagyapuri, Bharatpur–04, Chitwan'}, coordinates: [27.6714381,84.3987664], map: 'https://www.google.com/maps/dir//Galaxy+Garden+Resort,+Yagyapuri+Bharatpur-04,+44200,+Nepal/@-33.8554591,151.0375424,5267m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3994fbdfaf152d77:0x4e794b644fc512fc!2m2!1d84.3987664!2d27.6714381?entry=ttu' }
  },
  // Optional: 'assets/couple.jpg'. Blank means this section is hidden.
  portrait: '', portraitAlt: {ne: 'दिलिप र सरु', en: 'Dilip and Saru'},
  // Add only your own story. Blank means hidden. Example: {ne:'...', en:'...'}.
  story: {ne: '', en: ''},
  // Example: [{src:'assets/photo-1.jpg', alt:{ne:'...', en:'...'}}]
  gallery: [],
  // User-supplied final music file. Set blank to hide the music control.
  audio: 'assets/shree-ganesh-behuli-final.mp3',
  defaultLanguage: 'ne'
};
