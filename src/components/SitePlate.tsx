import Plate, { type PlateAction } from "./home/Plate";

// Use the drawn dimensions of each home plate. Resizing the face independently
// would crop the rim and move the words off center when the button is pressed.
const sizes = {
  short: { plate: "pl-start-a-chat-blue-h72", w: 212, tone: "blue" },
  medium: { plate: "pl-get-started-on-web-blue-h72", w: 306, tone: "blue" },
  long: { plate: "pl-make-videos-on-desktop-blue-h72", w: 410, tone: "blue" },
  pearl: { plate: "pl-make-videos-on-your-phone-pearl-h72", w: 436, tone: "pearl" },
} as const;

type Props = {
  label: string;
  size?: keyof typeof sizes;
  action?: PlateAction;
  placement?: "header" | "footer";
};

export default function SitePlate({ label, size = "medium", action = { kind: "web" }, placement }: Props) {
  return (
    <Plate
      {...sizes[size]}
      h={72}
      label={label}
      action={action}
      icon={action.kind === "ios" ? "apple" : undefined}
      placement={placement}
    />
  );
}
