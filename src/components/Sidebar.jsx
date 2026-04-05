import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolder,
  faRobot,
  faBook,
  faGlobe,
  faServer,
  faList,
  faBolt,
  faBriefcase,
  faPlay,
  faVault,
  faDatabase,
  faKey,
  faBuilding,
  faPlug
} from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  const menuItem =
  "flex items-center gap-2 px-3 py-2 rounded cursor-pointer text-gray-700 hover:bg-blue-600 hover:text-white transition";

  return (
<div className="hidden md:block w-60 bg-gray-100 p-4 border-r text-gray-800">
      <h2 className="text-xs text-gray-500 mb-2">MY PROJECTS</h2>
      <ul className="space-y-2 text-sm">
        <li className={menuItem}>
          <FontAwesomeIcon icon={faFolder} /> Agents
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faRobot} /> AI Models
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faBook} /> Library
        </li>
      </ul>

      <h2 className="text-xs text-gray-500 mt-6 mb-2">ORCHESTRATOR</h2>
      <ul className="space-y-2 text-sm">
        <li className={menuItem}>
          <FontAwesomeIcon icon={faGlobe} /> Published
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faServer} /> Machines
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faList} /> Queues
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faBolt} /> Triggers
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faBriefcase} /> Jobs
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faPlay} /> Executions
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faVault} /> Vault
        </li>

        {/* ACTIVE ITEM */}
        <li className="flex items-center gap-2 px-3 py-2 rounded bg-blue-600 text-white">
          <FontAwesomeIcon icon={faDatabase} /> Knowledge Base
        </li>

        <li className={menuItem}>
          <FontAwesomeIcon icon={faKey} /> Key Store
        </li>
      </ul>

      <h2 className="text-xs text-gray-500 mt-6 mb-2">ADMIN</h2>
      <ul className="space-y-2 text-sm">
        <li className={menuItem}>
          <FontAwesomeIcon icon={faBuilding} /> Tenant
        </li>
        <li className={menuItem}>
          <FontAwesomeIcon icon={faPlug} /> Integrations
        </li>
      </ul>

    </div>
  );
};

export default Sidebar;