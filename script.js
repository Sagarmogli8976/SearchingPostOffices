let userData = {};
let postOffices = [];

// Step 1: Get IP
async function getIP() {
  let res = await fetch("https://api.ipify.org?format=json");
  let data = await res.json();
  return data.ip;
}

// Step 2: Get user info
async function getUserInfo() {
  try {
    let ip = await getIP();

    document.getElementById("ipBox").innerText = "IP: " + ip;

    let res = await fetch(`https://ipapi.co/${ip}/json/`);
    userData = await res.json();

    displayInfo(userData);
    showMap(userData.latitude, userData.longitude);
    showTime(userData.timezone);
    getPostOffices(userData.postal);

  } catch (err) {
    alert("Error fetching data");
  }
}

// Step 3: Display info
function displayInfo(data) {
  document.getElementById("infoBox").innerHTML = `
    <p>City: ${data.city}</p>
    <p>Region: ${data.region}</p>
    <p>Country: ${data.country_name}</p>
    <p>Pincode: ${data.postal}</p>
    <p>Timezone: ${data.timezone}</p>
  `;
}

// Step 4: Google Map
function showMap(lat, lon) {
  document.getElementById("map").innerHTML = `
    <iframe
      src="https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed">
    </iframe>
  `;
}

// Step 5: Show time
function showTime(timezone) {
  let now = new Date().toLocaleString("en-US", { timeZone: timezone });
  document.getElementById("timeBox").innerText = "Local Time: " + now;
}

// Step 6: Post offices
async function getPostOffices(pincode) {
  let res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
  let data = await res.json();

  if (data[0].Status !== "Success") {
    alert("No post office found");
    return;
  }

  postOffices = data[0].PostOffice;
  displayPO(postOffices);
}

// Display post offices
function displayPO(list) {
  let container = document.getElementById("postList");
  container.innerHTML = "";

  list.forEach(po => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <p><b>Name:</b> ${po.Name}</p>
      <p><b>Branch:</b> ${po.BranchType}</p>
      <p><b>District:</b> ${po.District}</p>
    `;

    container.appendChild(div);
  });
}

// Step 7: Search filter
function filterPO() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = postOffices.filter(po =>
    po.Name.toLowerCase().includes(value) ||
    po.BranchType.toLowerCase().includes(value)
  );

  displayPO(filtered);
}