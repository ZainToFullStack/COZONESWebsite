import { FaPrint, FaParking } from "react-icons/fa";
import { MdMeetingRoom, MdAccessTimeFilled } from "react-icons/md"
import { RiTeamFill } from "react-icons/ri";
import { IoWifi } from "react-icons/io5";
import { MdElectricalServices, MdCoffeeMaker } from "react-icons/md";
import { GiLockers } from "react-icons/gi";
import { FaMailBulk } from "react-icons/fa";
import { SlPrinter } from "react-icons/sl";
import { FaComputer } from "react-icons/fa6";
const amenities = [
    { id: 1, name: "High-Speed Internet / WiFi", icon: IoWifi },
    { id: 2, name: " Backup Power", icon: MdElectricalServices },
    { id: 3, name: "Cafe / Kitchen Area", icon: MdCoffeeMaker },
    { id: 4, name: "Lockers / Secure Cabinets", icon: GiLockers },
    { id: 5, name: "Networking Events / Community Programs", icon: RiTeamFill },
    // { id: 6, name: "Meeting Rooms / Conference Rooms", icon: MdMeetingRoom }, 
    { id: 7, name: "24/7 Access", icon: MdAccessTimeFilled },
    { id: 8, name: "Printing Facilities", icon: SlPrinter },
    { id: 9, name: "Parking Space", icon: FaParking },
    { id: 10, name: "Mail Handling", icon: FaMailBulk },
    { id: 11, name: "IT and Business Center", icon: FaComputer },
];

export default amenities;
