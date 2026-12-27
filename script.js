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
