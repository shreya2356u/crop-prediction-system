// Crop prediction web demo
// Same idea as my Python project: compare values with typical crop conditions
const cropProfiles = {
  rice: [80,45,40,24,82,6.5,220],
  maize: [78,48,20,22,65,6.2,85],
  wheat: [70,40,25,18,55,6.8,60],
  cotton: [120,45,20,28,60,7.0,80],
  banana: [100,80,50,27,80,6.0,110],
  chickpea: [40,65,80,19,25,7.3,80],
  kidneybeans: [20,65,20,20,22,5.8,105],
  mango: [20,25,30,31,50,5.8,95],
  grapes: [25,130,200,24,82,6.0,65],
  coffee: [100,25,30,25,60,6.7,160]
};
const cropEmoji = { rice:'🍚', maize:'🌽', wheat:'🌾', cotton:'☁️', banana:'🍌', chickpea:'🫘', kidneybeans:'🫘', mango:'🥭', grapes:'🍇', coffee:'☕' };
// scale so big values like rainfall do not dominate small values like pH
const scale = [50,50,50,10,30,1.5,80];

document.getElementById('predictBtn').addEventListener('click', () => {
  const ids = ['N','P','K','temperature','humidity','ph','rainfall'];
  const values = ids.map(id => parseFloat(document.getElementById(id).value));
  const result = document.getElementById('result');
  if (values.some(v => isNaN(v))) { result.textContent = 'Please fill all values properly.'; return; }
  let bestCrop = '', bestDistance = Infinity, secondCrop = '', secondDistance = Infinity;
  for (const crop in cropProfiles) {
    const profile = cropProfiles[crop];
    let distance = 0;
    for (let i = 0; i < values.length; i++) {
      const diff = (values[i] - profile[i]) / scale[i];
      distance += diff * diff;
    }
    distance = Math.sqrt(distance);
    if (distance < bestDistance) { secondCrop = bestCrop; secondDistance = bestDistance; bestCrop = crop; bestDistance = distance; }
    else if (distance < secondDistance) { secondCrop = crop; secondDistance = distance; }
  }
  result.innerHTML = 'Recommended crop for your farm:<br><span class="crop-name">' + cropEmoji[bestCrop] + ' ' + bestCrop + '</span><br>Second option: ' + secondCrop + '<br><small>This is a demo based on typical conditions. My Python model in this repo does the same work with Random Forest and Decision Tree.</small>';
});

// crop photo in result card
const cropPhotos = { rice:'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80', wheat:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80', maize:'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1000&q=80' };
new MutationObserver(() => {
  const result = document.getElementById('result');
  const nameEl = result.querySelector('.crop-name');
  if (nameEl && !result.querySelector('.crop-photo')) {
    const crop = nameEl.textContent.replace(/[^a-z]/gi,'').toLowerCase();
    const img = document.createElement('img'); img.className='crop-photo'; img.alt=crop;
    img.src = cropPhotos[crop] || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80';
    img.onerror = () => img.remove(); result.prepend(img);
  }
}).observe(document.getElementById('result'), { childList:true });

// Language selector - English, Hindi, Bengali, Hinglish
let currentLang = 'en';
const translations = {
  hi: { 'Crop Prediction System':'फसल भविष्यवाणी प्रणाली','Enter your soil and weather values and get a recommended crop.':'अपनी मिट्टी और मौसम के मान भरें और उपयुक्त फसल जानें।','Enter farm details':'खेत की जानकारी भरें','Nitrogen (N)':'नाइट्रोजन (N)','Phosphorus (P)':'फॉस्फोरस (P)','Potassium (K)':'पोटैशियम (K)','Temperature (°C)':'तापमान (°C)','Humidity (%)':'नमी (%)','Soil pH':'मिट्टी का pH','Rainfall (mm)':'वर्षा (mm)','🌾 Recommend Crop':'🌾 फसल बताएं','How it works':'यह कैसे काम करता है' },
  bn: { 'Crop Prediction System':'ফসল পূর্বাভাস ব্যবস্থা','Enter your soil and weather values and get a recommended crop.':'মাটি ও আবহাওয়ার মান দিন এবং উপযুক্ত ফসল জানুন।','Enter farm details':'খামারের তথ্য দিন','Nitrogen (N)':'নাইট্রোজেন (N)','Phosphorus (P)':'ফসফরাস (P)','Potassium (K)':'পটাশিয়াম (K)','Temperature (°C)':'তাপমাত্রা (°C)','Humidity (%)':'আর্দ্রতা (%)','Soil pH':'মাটির pH','Rainfall (mm)':'বৃষ্টিপাত (mm)','🌾 Recommend Crop':'🌾 ফসল বলুন','How it works':'এটি কীভাবে কাজ করে' },
  hinglish: { 'Crop Prediction System':'Crop Prediction System','Enter your soil and weather values and get a recommended crop.':'Apni mitti aur mausam ki values daalo, sahi crop pata chalega.','Enter farm details':'Khet ki details daalo','Nitrogen (N)':'Nitrogen (N)','Phosphorus (P)':'Phosphorus (P)','Potassium (K)':'Potassium (K)','Temperature (°C)':'Temperature (°C)','Humidity (%)':'Nami / Humidity (%)','Soil pH':'Mitti ka pH','Rainfall (mm)':'Baarish (mm)','🌾 Recommend Crop':'🌾 Crop batao','How it works':'Ye kaise kaam karta hai' }
};
const originalTexts = [];
document.querySelectorAll('h1,h2,p,label,button').forEach(el => { if (el.childNodes.length && el.childNodes[0].nodeType===3) originalTexts.push([el, el.childNodes[0].textContent]); });
const langBar = document.createElement('div'); langBar.className='lang-bar';
langBar.innerHTML = '🌐 <select id="langSelect"><option value="en">English</option><option value="hi">हिन्दी</option><option value="bn">বাংলা</option><option value="hinglish">Hinglish</option></select>';
document.body.appendChild(langBar);
document.getElementById('langSelect').addEventListener('change', e => {
  currentLang = e.target.value;
  originalTexts.forEach(([el, original]) => { const key = original.trim(); el.childNodes[0].textContent = (translations[currentLang] && translations[currentLang][key]) || original; });
});

// Assistant chatbot - simple rule based answers
const chatAnswers = {
  en: { hello:'Hello farmer friend! Ask me about NPK, values to enter, crop advice or season tips.', npk:'N means Nitrogen, P means Phosphorus and K means Potassium. These are main nutrients in soil. You can get these values from a soil test report.', values:'Enter N, P, K from soil test, temperature and humidity of your area, soil pH and expected rainfall in mm.', crop:'After filling values, press Recommend Crop. For example, high rainfall and humidity usually suits rice.', season:'Kharif crops need more rain, rabi crops grow in winter with less rain. Always check local weather before sowing.', fallback:'I can help with NPK meaning, which values to enter, crop advice and season tips. Please ask in simple words.' },
  hi: { hello:'नमस्ते किसान भाई! मुझसे NPK, मान भरने, फसल सलाह या मौसम के बारे में पूछें।', npk:'N मतलब नाइट्रोजन, P मतलब फॉस्फोरस, K मतलब पोटैशियम। ये मिट्टी के मुख्य पोषक तत्व हैं। ये मान मिट्टी जांच रिपोर्ट से मिलेंगे।', values:'मिट्टी जांच से N, P, K भरें, अपने क्षेत्र का तापमान और नमी, मिट्टी का pH और वर्षा mm में भरें।', crop:'मान भरकर फसल बताएं बटन दबाएं। ज्यादा वर्षा और नमी में आमतौर पर धान अच्छा होता है।', season:'खरीफ फसल को ज्यादा बारिश चाहिए, रबी फसल सर्दी में कम बारिश में होती है। बुवाई से पहले मौसम जरूर देखें।', fallback:'मैं NPK, मान भरने, फसल सलाह और मौसम के बारे में बता सकता हूं। सरल शब्दों में पूछें।' },
  bn: { hello:'নমস্কার কৃষক বন্ধু! NPK, মান দেওয়া, ফসলের পরামর্শ বা মরসুম সম্পর্কে জিজ্ঞাসা করুন।', npk:'N মানে নাইট্রোজেন, P মানে ফসফরাস, K মানে পটাশিয়াম। এগুলো মাটির প্রধান পুষ্টি। মাটি পরীক্ষার রিপোর্টে এই মান পাবেন।', values:'মাটি পরীক্ষা থেকে N, P, K দিন, এলাকার তাপমাত্রা ও আর্দ্রতা, মাটির pH এবং বৃষ্টিপাত mm-এ দিন।', crop:'মান দিয়ে ফসল বলুন বোতাম টিপুন। বেশি বৃষ্টি ও আর্দ্রতায় সাধারণত ধান ভালো হয়।', season:'খরিফ ফসলে বেশি বৃষ্টি লাগে, রবি ফসল শীতে কম বৃষ্টিতে হয়। বপনের আগে আবহাওয়া দেখুন।', fallback:'আমি NPK, মান দেওয়া, ফসলের পরামর্শ ও মরসুম সম্পর্কে বলতে পারি। সহজ কথায় জিজ্ঞাসা করুন।' },
  hinglish: { hello:'Namaste kisan bhai! NPK, values daalne, crop advice ya season ke baare me puchho.', npk:'N matlab Nitrogen, P matlab Phosphorus, K matlab Potassium. Ye mitti ke main nutrients hain. Soil test report se values milengi.', values:'Soil test se N, P, K daalo, area ka temperature aur humidity, mitti ka pH aur baarish mm me daalo.', crop:'Values bhar ke Crop batao button dabao. Zyada baarish aur nami me aam taur par dhaan achha hota hai.', season:'Kharif crop ko zyada baarish chahiye, rabi crop sardi me kam baarish me hoti hai. Buaai se pehle mausam dekho.', fallback:'Main NPK, values, crop advice aur season ke baare me bata sakta hu. Simple words me puchho.' }
};
const chatFab = document.createElement('button'); chatFab.className='chat-fab'; chatFab.textContent='💬'; document.body.appendChild(chatFab);
const chatPanel = document.createElement('div'); chatPanel.className='chat-panel';
chatPanel.innerHTML = '<div class="chat-head">🤖 Farmer Assistant</div><div class="chat-body" id="chatBody"></div><form class="chat-form" id="chatForm"><input id="chatInput" placeholder="Type your question..."><button>Send</button></form>';
document.body.appendChild(chatPanel);
function addChat(text, who) { const d=document.createElement('div'); d.className='chat-msg '+who; d.textContent=text; const b=document.getElementById('chatBody'); b.appendChild(d); b.scrollTop=b.scrollHeight; }
chatFab.addEventListener('click', () => { chatPanel.classList.toggle('open'); if (!document.getElementById('chatBody').children.length) addChat(chatAnswers[currentLang].hello,'bot'); });
document.getElementById('chatForm').addEventListener('submit', e => {
  e.preventDefault(); const input=document.getElementById('chatInput'); const q=input.value.trim(); if(!q) return;
  addChat(q,'user'); input.value=''; const s=q.toLowerCase(); const a=chatAnswers[currentLang];
  let reply=a.fallback;
  if (/npk|nitrogen|phosphorus|potassium|नाइट्रोजन|নাইট্রোজেন/.test(s)) reply=a.npk;
  else if (/value|enter|fill|मान|মান|daal|bhar/.test(s)) reply=a.values;
  else if (/season|kharif|rabi|मौसम|মরসুম|mausam/.test(s)) reply=a.season;
  else if (/crop|rice|wheat|फसल|ফসল|fasal/.test(s)) reply=a.crop;
  else if (/hi|hello|namaste|नमस्ते|নমস্কার/.test(s)) reply=a.hello;
  setTimeout(() => addChat(reply,'bot'), 350);
});
