import type { ReactNode } from 'react';
import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaPlug,
  FaBrain,
  FaChartLine,
  FaCloud,
  FaServer,
  FaUsersCog,
  FaHeadset,
  FaLightbulb,
  FaSchool,
  FaHospital,
  FaHardHat,
  FaTicketAlt,
  FaFileContract,
  FaAddressBook,
  FaRobot,
  FaCode,
  FaBriefcase,
} from 'react-icons/fa';

export const iconRegistry: Record<string, ReactNode> = {
  'laptop-code': <FaLaptopCode />,
  mobile: <FaMobileAlt />,
  'paint-brush': <FaPaintBrush />,
  plug: <FaPlug />,
  brain: <FaBrain />,
  'chart-line': <FaChartLine />,
  cloud: <FaCloud />,
  server: <FaServer />,
  'users-cog': <FaUsersCog />,
  headset: <FaHeadset />,
  lightbulb: <FaLightbulb />,
  school: <FaSchool />,
  hospital: <FaHospital />,
  'hard-hat': <FaHardHat />,
  ticket: <FaTicketAlt />,
  'file-contract': <FaFileContract />,
  'address-book': <FaAddressBook />,
  robot: <FaRobot />,
  code: <FaCode />,
  briefcase: <FaBriefcase />,
};

export const iconKeys = Object.keys(iconRegistry);

export const getIcon = (key?: string, fallback: ReactNode = <FaCode />): ReactNode =>
  (key && iconRegistry[key]) || fallback;

export default iconRegistry;
