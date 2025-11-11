
import p1 from "../assets/p1.jpg"
import p2 from "../assets/p2.jpg"


export const parkingAreas = [
    {
      "id": 1,
      "name": "Downtown Parking Lot",
      "location": "Main Street, City Center",
      "image": p1,
      "slots": {
        "car": [
          { "slotNumber": "C1", "isBooked": false },
          { "slotNumber": "C2", "isBooked": true },
          { "slotNumber": "C3", "isBooked": false },
          { "slotNumber": "C4", "isBooked": true }
        ],
        "bike": [
          { "slotNumber": "B1", "isBooked": false },
          { "slotNumber": "B2", "isBooked": false },
          { "slotNumber": "B3", "isBooked": true }
        ],
        "truck": [
          { "slotNumber": "T1", "isBooked": true },
          { "slotNumber": "T2", "isBooked": false }
        ]
      }
    },
    {
      "id": 2,
      "name": "Mall Parking",
      "location": "Green Mall, Sector 5",
      "image": p2,
      "slots": {
        "car": [
          { "slotNumber": "C1", "isBooked": false },
          { "slotNumber": "C2", "isBooked": false },
          { "slotNumber": "C3", "isBooked": false }
        ],
        "bike": [
          { "slotNumber": "B1", "isBooked": true },
          { "slotNumber": "B2", "isBooked": false }
        ],
        "truck": [
          { "slotNumber": "T1", "isBooked": false }
        ]
      }
    }
  ]


  export const bookings = [
    {
      "id": 1,
      "user": {
        "name": "Soumen Das",
        "email": "sd@gmail.com"
      },
      "name": 'MetroPark master',
      "location": 'New York, USA',
      "price": '$5.00/hr',
      "rating": 4.5,
      "image": p1, 
      "status": "Ongoing"
    },
    {
      "id": 2,
      "user": {
        "name": "Soumen Das",
        "email": "sd@gmail.com"
      },
      "name": 'MetroPark master',
      "location": 'New York, USA',
      "price": '$5.00/hr',
      "rating": 4.5,
      "image": p2, 
      "status": "Completed"
    },
    {
      "id": 3,
      "user": {
        "name": "Soumen Das",
        "email": "sd@gmail.com"
      },
      "name": 'MetroPark master',
      "location": 'New York, USA',
      "price": '$5.00/hr',
      "rating": 4.5,
      "image": p1, 
      "status": "Cancelled"
    },
];
