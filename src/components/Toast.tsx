type Props = {
  message: string | null;
  visible: boolean;
};

export default function Toast({ message, visible }: Props) {
  return (
    <div className={"toast" + (visible ? " show" : "")} role="status" aria-live="polite">
      {message ?? ""}
    </div>
  );
}
