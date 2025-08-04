const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 3001;

// Static employee data
const employees = [
  {
    id: 163,
    name: "Selivanova Vera",
    position: "Designer",
    experience: "3 years",
    team: 15,
    birthday: "Aug 15, 1986",
    email: "vera.selivanova@gmail.com",
    phone: "+375 (29) 298-44-44",
    address: "Minsk, Pobeditelay, 135",
    status: "Full-time",
  },
  {
    id: 164,
    name: "Abramov Andrey",
    position: "Product Manager",
    experience: "3 years",
    team: 10,
    birthday: "Apr 20, 1987",
    email: "andrey.abramov@gmail.com",
    phone: "+375 (29) 300-22-11",
    address: "Minsk, Nezavisimosti Ave, 25",
    status: "Full-time",
  },
  {
    id: 165,
    name: "Durov Dmitriy",
    position: "Designer",
    experience: "3 years",
    team: 35,
    birthday: "Apr 10, 1988",
    email: "dmitriy.durov@gmail.com",
    phone: "+375 (29) 312-77-90",
    address: "Minsk, Derzinskogo, 47",
    status: "Full-time",
  },
  {
    id: 166,
    name: "Antonov Maksim",
    position: "Product Manager",
    experience: "3 years",
    team: 21,
    birthday: "Dec 28, 1984",
    email: "maksim.antonov@gmail.com",
    phone: "+375 (29) 321-98-76",
    address: "Minsk, Pobeditelay, 135",
    status: "Full-time",
  },
  {
    id: 167,
    name: "Petrova Alina",
    position: "UX Researcher",
    experience: "2 years",
    team: 12,
    birthday: "Jun 02, 1990",
    email: "alina.petrova@gmail.com",
    phone: "+375 (29) 456-78-90",
    address: "Minsk, Kalvariyskaya, 10",
    status: "Part-time",
  },
  {
    id: 168,
    name: "Kuznetsov Alexey",
    position: "Frontend Developer",
    experience: "4 years",
    team: 8,
    birthday: "Mar 11, 1989",
    email: "alexey.kuznetsov@gmail.com",
    phone: "+375 (29) 555-67-32",
    address: "Minsk, Lenina, 23",
    status: "Full-time",
  },
  {
    id: 169,
    name: "Ivanova Marina",
    position: "HR Specialist",
    experience: "5 years",
    team: 5,
    birthday: "Sep 18, 1985",
    email: "marina.ivanova@gmail.com",
    phone: "+375 (29) 678-22-44",
    address: "Minsk, Surganova, 12",
    status: "Full-time",
  },
  {
    id: 170,
    name: "Morozov Pavel",
    position: "Backend Developer",
    experience: "6 years",
    team: 11,
    birthday: "Jan 30, 1983",
    email: "pavel.morozov@gmail.com",
    phone: "+375 (29) 700-11-55",
    address: "Minsk, Moskovskaya, 45",
    status: "Full-time",
  },
  {
    id: 171,
    name: "Volkova Ekaterina",
    position: "QA Engineer",
    experience: "3 years",
    team: 6,
    birthday: "Feb 21, 1992",
    email: "ekaterina.volkova@gmail.com",
    phone: "+375 (29) 612-88-90",
    address: "Minsk, Timiryazeva, 89",
    status: "Full-time",
  },
  {
    id: 172,
    name: "Smirnov Ilya",
    position: "Data Analyst",
    experience: "2 years",
    team: 14,
    birthday: "Oct 07, 1991",
    email: "ilya.smirnov@gmail.com",
    phone: "+375 (29) 609-55-41",
    address: "Minsk, Nemiga, 4",
    status: "Contract",
  },
  {
    id: 173,
    name: "Fedorova Svetlana",
    position: "Marketing Specialist",
    experience: "4 years",
    team: 9,
    birthday: "May 12, 1987",
    email: "svetlana.fedorova@gmail.com",
    phone: "+375 (29) 543-21-98",
    address: "Minsk, Kalinina, 22",
    status: "Full-time",
  },
  {
    id: 174,
    name: "Stepanov Oleg",
    position: "UI Designer",
    experience: "3 years",
    team: 7,
    birthday: "Nov 15, 1986",
    email: "oleg.stepanov@gmail.com",
    phone: "+375 (29) 512-76-33",
    address: "Minsk, Platonova, 17",
    status: "Full-time",
  },
  {
    id: 175,
    name: "Nikolaeva Anna",
    position: "Recruiter",
    experience: "2 years",
    team: 4,
    birthday: "Jul 22, 1993",
    email: "anna.nikolaeva@gmail.com",
    phone: "+375 (29) 433-12-88",
    address: "Minsk, Kropotkina, 5",
    status: "Part-time",
  },
  {
    id: 176,
    name: "Belov Artem",
    position: "Project Manager",
    experience: "7 years",
    team: 18,
    birthday: "Dec 09, 1982",
    email: "artem.belov@gmail.com",
    phone: "+375 (29) 421-77-66",
    address: "Minsk, Gikalo, 33",
    status: "Full-time",
  },
  {
    id: 177,
    name: "Egorova Tatiana",
    position: "Customer Support",
    experience: "1 year",
    team: 3,
    birthday: "Aug 30, 1994",
    email: "tatiana.egorova@gmail.com",
    phone: "+375 (29) 409-22-31",
    address: "Minsk, Vaneeva, 8",
    status: "Full-time",
  },
  {
    id: 178,
    name: "Sokolov Viktor",
    position: "DevOps Engineer",
    experience: "5 years",
    team: 13,
    birthday: "Mar 03, 1986",
    email: "viktor.sokolov@gmail.com",
    phone: "+375 (29) 400-77-99",
    address: "Minsk, Tolbukhina, 26",
    status: "Full-time",
  },
  {
    id: 179,
    name: "Lebedeva Olga",
    position: "Accountant",
    experience: "6 years",
    team: 2,
    birthday: "Apr 17, 1985",
    email: "olga.lebedeva@gmail.com",
    phone: "+375 (29) 399-88-77",
    address: "Minsk, Komsomolskaya, 14",
    status: "Full-time",
  },
  {
    id: 180,
    name: "Kiselev Roman",
    position: "Business Analyst",
    experience: "4 years",
    team: 20,
    birthday: "Sep 05, 1988",
    email: "roman.kiselev@gmail.com",
    phone: "+375 (29) 388-44-22",
    address: "Minsk, Pritytskogo, 99",
    status: "Full-time",
  },
];

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.emit("initial_data", employees);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server with Socket.IO running on port ${PORT}`);
});
