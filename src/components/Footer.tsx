import Closing from "./home/sections/Closing";
import "./home/home.css";
import "./home/home-phone.css";

/** Keep the responsive link columns, phone disclosures and full candy name together. */
export default function Footer() {
  return (
    <div className="vh site-footer">
      <div className="vh-board">
        <Closing />
      </div>
    </div>
  );
}
