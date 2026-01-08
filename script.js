// Agencies with multiple departure times
const agencies = [
  {
    id: 1,
    name: "Buea Express",
    from: "Buea",
    to: "Limbe",
    price: 1000,
    seats: 12,
    bookedSeats: {}, // key = time, value = array of booked seats
    departures: ["08:00", "12:00", "16:00"]
  },
  {
    id: 2,
    name: "Mountain Star",
    from: "Buea",
    to: "Douala",
    price: 1500,
    seats: 16,
    bookedSeats: { "09:30": [1,2] },
    departures: ["09:30", "15:00"]
  }
];

let selectedSeat = null;
let selectedAgency = null;
let selectedTime = null;

// Search trips
function searchTrips() {
  let from = document.getElementById("fromInput").value;
  let to = document.getElementById("toInput").value;
  let results = document.getElementById("results");

  results.innerHTML = "";

  agencies.forEach(agency => {
    if (agency.from === from && agency.to === to) {

      // For each departure time
      agency.departures.forEach(time => {
        results.innerHTML += `
          <div class="box">
            <h3>${agency.name}</h3>
            <p>Route: ${agency.from} → ${agency.to}</p>
            <p>Departure Time: ${time}</p>
            <p>Price: ${agency.price} FCFA</p>

            <h4>Select Seat</h4>
            <div class="seat-area">
              ${createSeats(agency, time)}
            </div>

            <button onclick="pay(${agency.price}, ${agency.id}, '${time}')">
              Pay with MTN MoMo
            </button>
          </div>
        `;
      });
    }
  });
}

// Create seats for a specific departure time
function createSeats(agency, time) {
  let seatsHTML = "";
  let booked = agency.bookedSeats[time] || [];
  for (let i = 1; i <= agency.seats; i++) {
    let taken = booked.includes(i);
    seatsHTML += `
      <div class="seat ${taken ? 'taken' : ''}" 
           onclick="selectSeat(${i}, ${agency.id}, '${time}')">
        ${i}
      </div>
    `;
  }
  return seatsHTML;
}

// Select seat
function selectSeat(seatNumber, agencyId, time) {
  selectedSeat = seatNumber;
  selectedAgency = agencyId;
  selectedTime = time;

  document.querySelectorAll(".seat").forEach(s => {
    s.classList.remove("selected");
  });

  event.target.classList.add("selected");
}

// Pay
function pay(price, agencyId, time) {
  if (selectedSeat === null || selectedAgency !== agencyId || selectedTime !== time) {
    alert("Please select a seat for this departure time first");
    return;
  }

  let fee = price * 0.03;
  let total = price + fee;

  alert(
    "Agency: " + agencies.find(a => a.id === agencyId).name +
    "\nSeat: " + selectedSeat +
    "\nDeparture: " + selectedTime +
    "\nPrice: " + price +
    "\nFee (3%): " + fee +
    "\nTotal: " + total
  );

  // Mark seat as booked
  if (!agencies.find(a => a.id === agencyId).bookedSeats[selectedTime]) {
    agencies.find(a => a.id === agencyId).bookedSeats[selectedTime] = [];
  }
  agencies.find(a => a.id === agencyId).bookedSeats[selectedTime].push(selectedSeat);

  // Reset selection
  selectedSeat = null;
  selectedAgency = null;
  selectedTime = null;

  // Refresh trips to update seat colors
  searchTrips();
}