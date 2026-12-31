// Keep the original tap target intact throughout the click event.
function setupNavigation(){
 const button=document.getElementById('hamburgerBtn')
 const menu=document.getElementById('sidebarNav')
 const icon=button.querySelector('i')
 const shade=document.getElementById('drawerBackdrop')
 const narrow=matchMedia('(max-width: 1200px)')
 function show(open){
  menu.classList.toggle('open',open)
  shade?.classList.toggle('show',open)
  button.setAttribute('aria-expanded',String(open))
  button.setAttribute('aria-label',open?'Close navigation':'Open navigation')
  icon.classList.toggle('fa-bars',!open)
  icon.classList.toggle('fa-xmark',open)
 }
 button.addEventListener('click',()=>show(!menu.classList.contains('open')))
 document.addEventListener('click',e=>{
  if(!menu.classList.contains('open')||button.contains(e.target))return
  if(!menu.contains(e.target)||e.target.closest('a'))show(false)
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){show(false);button.focus()}
 })
 narrow.addEventListener('change',()=>show(false))
 window.addEventListener('pageshow',()=>show(false))
}
setupNavigation()
// Optional official documents. Enter a relative filename or a shareable https URL.
const centerFiles = { logo:'logo.webp', paper:'', application:'' };
const words={
 muhurtham:['Muhurtham','முகூர்த்தம்','मुहूर्त'],
 muhurthamDesc:['Choose an auspicious date and time for a wedding, housewarming or new venture. Share the event location and your preferred dates.','திருமணம், புதுமனை புகுவிழா அல்லது புதிய தொழில் தொடங்க நல்ல நாள் மற்றும் நேரம் தேர்வு செய்யலாம். நிகழ்ச்சி நடைபெறும் இடத்தையும் விருப்பத் தேதிகளையும் தெரிவிக்கவும்.','विवाह, गृह प्रवेश या नए व्यवसाय के लिए शुभ तिथि और समय चुनें। कार्यक्रम का स्थान और अपनी पसंद की तारीखें बताएं।'],
 payment:['Consultation and course fees · UPI QR','ஆலோசனை மற்றும் பயிற்சிக் கட்டணம் · UPI QR','परामर्श और पाठ्यक्रम शुल्क · UPI QR'],
 matrimony:['Matrimony','திருமணத் தகவல் சேவை','विवाह परिचय सेवा'],
 soon:['Coming soon','விரைவில்','जल्द आ रही है'],
 recognition:['Saravanan with his awards and certificates','விருதுகள் மற்றும் சான்றிதழ்களுடன் சரவணன்','अपने पुरस्कारों और प्रमाणपत्रों के साथ सरवणन'],
 heritage:['From the family archive · Astrologer V. Murugan’s card','குடும்ப ஆவணம் · ஜோதிடர் V. முருகனின் பழைய அட்டை','पारिवारिक संग्रह · ज्योतिषी वी. मुरुगन का पुराना कार्ड'],
 affiliation:['Sivakasi study centre affiliation certificate · 2025–26','சிவகாசி பயிற்சி மைய இணைப்புச் சான்றிதழ் · 2025–26','शिवकाशी अध्ययन केंद्र का संबद्धता प्रमाणपत्र · 2025–26'],
 'youth-award':['Nation First Youth Award · 12 January 2026','நேஷன் ஃபர்ஸ்ட் இளைஞர் விருது · 12 ஜனவரி 2026','नेशन फ़र्स्ट युवा पुरस्कार · 12 जनवरी 2026'],
 institute:['Institute','பயிற்சி மையம்','संस्थान'],
 apply:['Course application','பயிற்சி விண்ணப்பம்','पाठ्यक्रम आवेदन'],
 applyLink:['Apply for training','பயிற்சிக்கு விண்ணப்பிக்கவும்','प्रशिक्षण के लिए आवेदन करें'],
 founderName:['Saravanan · Founder','சரவணன் · நிறுவனர்','सरवणन · संस्थापक'],
 father:['Founder’s father','நிறுவனரின் தந்தை','संस्थापक के पिता'],
 papers:['Research papers','ஆய்வுக் கட்டுரைகள்','शोध पत्र'],
 topic:['International job opportunities','வெளிநாட்டு வேலைவாய்ப்புகள்','विदेश में रोजगार के अवसर'],
 topicLink:['View research topic','ஆய்வுத் தலைப்பைக் காண்க','शोध विषय देखें'],
 summary:['Topic overview','ஆய்வுத் தலைப்பின் அறிமுகம்','विषय का परिचय'],
 request:['Request the paper in Gmail','முழுக் கட்டுரையையும் Gmail மூலம் கோரவும்','Gmail से पूरा शोध पत्र माँगें'],
 viewPdf:['Open research paper (PDF)','ஆய்வுக் கட்டுரையைத் திறக்கவும் (PDF)','शोध पत्र खोलें (PDF)'],
 formPdf:['Open application form (PDF)','விண்ணப்பப் படிவம் (PDF)','आवेदन पत्र खोलें (PDF)'],
 reach:['Contact the centre','மையத்தைத் தொடர்புகொள்ளவும்','केंद्र से संपर्क करें'],
 mapLink:['Open in Google Maps','Google Maps இல் காண்க','Google Maps में देखें'],
 instructions:['Select the subject you would like to study. The centre can confirm dates, fees and availability by phone or email.','நீங்கள் கற்க விரும்பும் பாடத்தைத் தேர்ந்தெடுக்கவும். வகுப்பு தேதிகள், கட்டணம் மற்றும் இடவசதி பற்றி மையத்தைத் தொடர்புகொள்ளவும்.','अपनी रुचि का विषय चुनें। तारीखों, शुल्क और उपलब्धता की पुष्टि के लिए केंद्र से संपर्क करें।'],
 nameLabel:['Full name','முழுப் பெயர்','पूरा नाम'],
 phoneLabel:['Mobile number','கைபேசி எண்','मोबाइल नंबर'],
 emailLabel:['Email address','மின்னஞ்சல் முகவரி','ईमेल पता'],
 interest:['Subject of interest','விருப்பப் பாடம்','रुचि का विषय'],
 selectOne:['Choose a subject','பாடத்தைத் தேர்ந்தெடுக்கவும்','विषय चुनें'],
 vedic:['Vedic astrology','வேத ஜோதிடம்','वैदिक ज्योतिष'],
 kp:['KP system','கேபி முறை','केपी पद्धति'],
 nadi:['Nadi astrology','நாடி ஜோதிடம்','नाड़ी ज्योतिष'],
 vastu:['Vastu','வாஸ்து','वास्तु'],
 palm:['Palmistry','கைரேகை','हस्तरेखा'],
 pras:['Prasannam','பிரசன்னம்','प्रश्न ज्योतिष'],
 notes:['Questions or prior experience (optional)','கேள்விகள் அல்லது முன் அனுபவம் (விருப்பம்)','प्रश्न या पूर्व अनुभव (वैकल्पिक)'],
 review:['Review application','விண்ணப்பத்தைச் சரிபார்க்கவும்','आवेदन जाँचें'],
 send:['Open draft in Gmail','Gmail இல் வரைவைத் திறக்கவும்','Gmail में ड्राफ़्ट खोलें'],
 info:['Review your details, then send the draft in Gmail. This website does not submit or store your application.','விவரங்களைச் சரிபார்த்து Gmail மூலம் அனுப்புங்கள். இந்த இணையதளம் விண்ணப்பத்தை அனுப்பவோ சேமிக்கவோ செய்யாது.','विवरण जाँचें और Gmail से ड्राफ़्ट भेजें। यह वेबसाइट आवेदन भेजती या सहेजती नहीं है।'],
 fallback:['If Gmail does not open, copy the text and email it to','Gmail திறக்கவில்லை என்றால், விவரங்களை நகலெடுத்து இந்த முகவரிக்கு அனுப்பவும்','Gmail न खुले तो विवरण कॉपी करके इस पते पर भेजें'],
 phoneError:['Enter 7–15 digits.','7–15 இலக்கங்களை உள்ளிடவும்.','7–15 अंक दर्ज करें।']
}
const form=document.querySelector('#application'), preview=document.querySelector('#review')
const to='s.m.velmurugen@gmail.com'
function gmailCompose(subject,body=''){
 const url=new URL('https://mail.google.com/mail/')
 url.search=new URLSearchParams({view:'cm',fs:'1',to,su:subject,body})
 return url.href
}
const tr=k=>words[k][['en','ta','hi'].indexOf(document.documentElement.lang)]||words[k][0]
function centerLanguage(){
 document.querySelectorAll('[data-word]').forEach(e=>e.textContent=tr(e.dataset.word))
 if(form){form.elements.mobile.setCustomValidity('');preview.hidden=true}
 const link=document.querySelector('#paperLink')
 if(link){link.textContent=tr(centerFiles.paper?'viewPdf':'request');link.href=centerFiles.paper||gmailCompose(tr('papers')+' - '+tr('topic'))}
}
const logo=document.querySelector('#astroLogo')
if(logo)logo.src=centerFiles.logo
const official=document.querySelector('#officialForm')
if(official&&centerFiles.application){official.hidden=false;official.href=centerFiles.application}
if(form){
 form.oninput=()=>{preview.hidden=true;form.elements.mobile.setCustomValidity('')}
 form.onsubmit=e=>{
  e.preventDefault()
  const m=form.elements.mobile
  if(!/^\d{7,15}$/.test(m.value.replace(/\D/g,''))){m.setCustomValidity(tr('phoneError'));m.reportValidity();return}
  const lines=[tr('apply'),'']
  for(const el of form.querySelectorAll('input,select,textarea')){
   const value=el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.value.trim()
   if(value)lines.push(tr(el.dataset.key)+' — '+value)
  }
  const body=lines.join('\n')
  preview.querySelector('textarea').value=body
  preview.querySelector('#sendDraft').href=gmailCompose(tr('apply'),body)
  preview.hidden=false;preview.scrollIntoView({block:'nearest'})
 }
}
