
const tripContainer = document.querySelector('.trip-container');
const seatsContainer = document.querySelector('.seat-container');
const tripForm = document.querySelector('#trip-form');
const busLayout = document.querySelector('.bus-layout');
const bookBtn = document.querySelector('#book-btn');
const selectedSeatDisplay = document.querySelector('#selected-seat');
const searchBtn = document.querySelector('#search-btn');

let seats = [];
let selectedSeat = null;
let tripDetails = {};

function generateSeats() {
    for(let i = 0; i < 70; i++){
        const seat = document.createElement('div');
        seat.classList.add('seat');
        seat.textContent = i + 1;
        seat.dataset.seatNumber = i + 1;
        seat.addEventListener('click', () => selectSeat(seat));
        busLayout.appendChild(seat);
        seats.push({ element: seat, number: i + 1, booked: false});
    }  
}
generateSeats();

function selectSeat(seatElement) {
    if(seatElement.classList.contains('booked')) {
        const seatNumber = seatElement.dataset.seatNumber;
        const seat = seats.find(s => s.number == seatNumber);
        seat.booked = false;
        seatElement.classList.remove('booked');
        alert('Seat ${seatNumber} unbooked successfully!');
        return;
    }

    if(selectedSeat == seatElement){
        selectedSeat.classList.remove('selected');
        selectedSeat = null;
        selectedSeatDisplay.textContent = '';
        bookBtn.disabled = true;
    }else{
        if(selectedSeat) {
            selectedSeat.classList.remove('selected');
        }
    selectedSeat = seatElement;
    selectedSeat.classList.add('selected');
    selectedSeatDisplay.textContent = 'Selected Seat : ${selectedSeat.dataset.seatNumber}';
    bookBtn.disabled = false;
    }
}

bookBtn.addEventListener('click', () => {
    if (!selectedSeat){
        alert("Please select a seat.");
        return;
    }

    const seatNumber = selectedSeat.dataset.seatNumber;
    const seat = seats.find(s => s.number == seatNumber);
    seat.booked = true;
    selectedSeat.classList.add('booked');
    selectedSeat.classList.remove('selected');
    alert('Seat ${seatNumber} booked successfully for ${tripDetails.from} to ${tripDetails. to} on ${tripDetails.date}!');
    selectedSeat = null;
    selectedSeatDisplay.textContent = '';
    bookBtn.disabled = true;
    });

searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const from = document.querySelector('#from').value;
    const to = document.querySelector('#to').value;
    const date =document.querySelector('#date').value;
    tripDetails = { from, to, date };
    alert('Trip details: ${from} to ${to} on ${date}');
    tripContainer.display = 'none';
    tripContainer.display = 'block';

    seats.forEach(seat => {
        seat.element.classList.remove('booked');
        seat.booked = false;
    });
    selectedSeat = null;
    selectedSeatDisplay.textContent = '';
    bookBtn.disabled = true;
});

    







    



