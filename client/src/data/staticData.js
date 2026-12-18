import car1 from "../Assets/booking ignis.png";
import car2 from "../Assets/booking swift lxi.jpeg";
import car3 from "../Assets/booking waganor blue.png";
import car4 from "../Assets/booking waganor.png";
import car5 from "../Assets/booking-alto.png";
import car6 from "../Assets/vehicleModel1.png";

// ─── USERS (pre-seeded credentials) ─────────────────────────────────────────
// Login credentials:
//   admin@rentaride.com   / admin123   → Admin
//   john@rentaride.com    / john1234   → User
//   priya@rentaride.com   / priya1234  → User
//   vendor@rentaride.com  / vendor123  → Vendor
export const usersDB = [
  {
    _id: "user_001",
    username: "admin_nitesh",
    email: "admin@rentaride.com",
    password: "admin123",
    phoneNumber: "9876543210",
    adress: "123 Admin Street, Mumbai",
    profilePicture:
      "https://ui-avatars.com/api/?name=Admin+Nitesh&background=22c55e&color=fff",
    isAdmin: true,
    isUser: false,
    isVendor: false,
  },
  {
    _id: "user_002",
    username: "john_doe",
    email: "john@rentaride.com",
    password: "john1234",
    phoneNumber: "9123456780",
    adress: "45 Park Avenue, Delhi",
    profilePicture:
      "https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff",
    isAdmin: false,
    isUser: true,
    isVendor: false,
  },
  {
    _id: "user_003",
    username: "priya_sharma",
    email: "priya@rentaride.com",
    password: "priya1234",
    phoneNumber: "9988776655",
    adress: "78 MG Road, Bangalore",
    profilePicture:
      "https://ui-avatars.com/api/?name=Priya+Sharma&background=f59e0b&color=fff",
    isAdmin: false,
    isUser: true,
    isVendor: false,
  },
  {
    _id: "user_004",
    username: "vendor_raj",
    email: "vendor@rentaride.com",
    password: "vendor123",
    phoneNumber: "9001122334",
    adress: "12 Vendor Lane, Pune",
    profilePicture:
      "https://ui-avatars.com/api/?name=Vendor+Raj&background=8b5cf6&color=fff",
    isAdmin: false,
    isUser: false,
    isVendor: true,
  },
];

// ─── VEHICLES ─────────────────────────────────────────────────────────────────
export const vehiclesDB = [
  {
    _id: "veh_001",
    name: "Maruti Ignis",
    model: "Ignis Alpha",
    company: "Maruti Suzuki",
    year_made: "2022",
    transmition: "Manual",
    car_type: "Hatchback",
    seats: 5,
    fuel_type: "Petrol",
    registeration_number: "MH-01-AB-1234",
    price: 1200,
    ratting: 4,
    base_package: "Standard",
    car_title: "Maruti Ignis – City Cruiser",
    car_description:
      "Perfect city car with great fuel efficiency and modern features. Ideal for daily commutes and weekend trips.",
    image: [car1, car1],
    isDeleted: "false",
    isAdminApproved: true,
  },
  {
    _id: "veh_002",
    name: "Maruti Swift LXI",
    model: "Swift LXI",
    company: "Maruti Suzuki",
    year_made: "2023",
    transmition: "Manual",
    car_type: "Hatchback",
    seats: 5,
    fuel_type: "Petrol",
    registeration_number: "MH-02-CD-5678",
    price: 1400,
    ratting: 4,
    base_package: "Standard",
    car_title: "Swift LXI – The Sporty Hatch",
    car_description:
      "India's most loved hatchback. Sporty looks, peppy engine and excellent mileage make it a top choice.",
    image: [car2, car2],
    isDeleted: "false",
    isAdminApproved: true,
  },
  {
    _id: "veh_003",
    name: "Wagon R Blue",
    model: "Wagon R VXI",
    company: "Maruti Suzuki",
    year_made: "2022",
    transmition: "Automatic",
    car_type: "Hatchback",
    seats: 5,
    fuel_type: "CNG",
    registeration_number: "DL-03-EF-9012",
    price: 1100,
    ratting: 4,
    base_package: "Economy",
    car_title: "Wagon R – The Tall Boy",
    car_description:
      "Spacious cabin with tall-boy design. CNG variant gives excellent running cost savings.",
    image: [car3, car3],
    isDeleted: "false",
    isAdminApproved: true,
  },
  {
    _id: "veh_004",
    name: "Wagon R White",
    model: "Wagon R LXI",
    company: "Maruti Suzuki",
    year_made: "2021",
    transmition: "Manual",
    car_type: "Hatchback",
    seats: 5,
    fuel_type: "Petrol",
    registeration_number: "KA-04-GH-3456",
    price: 1000,
    ratting: 3,
    base_package: "Economy",
    car_title: "Wagon R – Budget Pick",
    car_description:
      "Reliable and affordable. Great for families looking for a budget-friendly rental option.",
    image: [car4, car4],
    isDeleted: "false",
    isAdminApproved: true,
  },
  {
    _id: "veh_005",
    name: "Maruti Alto",
    model: "Alto 800 LXI",
    company: "Maruti Suzuki",
    year_made: "2021",
    transmition: "Manual",
    car_type: "Hatchback",
    seats: 4,
    fuel_type: "Petrol",
    registeration_number: "TN-05-IJ-7890",
    price: 800,
    ratting: 3,
    base_package: "Economy",
    car_title: "Alto 800 – The Starter",
    car_description:
      "India's entry-level car. Compact, easy to drive and park. Best for solo or couple trips.",
    image: [car5, car5],
    isDeleted: "false",
    isAdminApproved: true,
  },
  {
    _id: "veh_006",
    name: "Honda City",
    model: "City ZX",
    company: "Honda",
    year_made: "2023",
    transmition: "Automatic",
    car_type: "Sedan",
    seats: 5,
    fuel_type: "Petrol",
    registeration_number: "MH-06-KL-2345",
    price: 2500,
    ratting: 5,
    base_package: "Premium",
    car_title: "Honda City – Premium Sedan",
    car_description:
      "Elegant sedan with premium interiors, smooth automatic transmission and advanced safety features.",
    image: [car6, car6],
    isDeleted: "false",
    isAdminApproved: true,
  },
];

// ─── LOCATIONS ────────────────────────────────────────────────────────────────
export const locationsDB = [
  { type: "location", district: "Mumbai", location: "Andheri West" },
  { type: "location", district: "Mumbai", location: "Bandra" },
  { type: "location", district: "Mumbai", location: "Dadar" },
  { type: "location", district: "Delhi", location: "Connaught Place" },
  { type: "location", district: "Delhi", location: "Karol Bagh" },
  { type: "location", district: "Delhi", location: "Lajpat Nagar" },
  { type: "location", district: "Bangalore", location: "Koramangala" },
  { type: "location", district: "Bangalore", location: "Indiranagar" },
  { type: "location", district: "Bangalore", location: "Whitefield" },
  { type: "location", district: "Pune", location: "Kothrud" },
  { type: "location", district: "Pune", location: "Hinjewadi" },
  { type: "car", district: null, location: null, brand: "Maruti Suzuki", model: "Ignis Alpha" },
  { type: "car", district: null, location: null, brand: "Maruti Suzuki", model: "Swift LXI" },
  { type: "car", district: null, location: null, brand: "Maruti Suzuki", model: "Wagon R VXI" },
  { type: "car", district: null, location: null, brand: "Honda", model: "City ZX" },
];

// ─── BOOKINGS (runtime array – new bookings get pushed here) ──────────────────
export const bookingsDB = [];
