import Link from "next/link";

const TalkButton = () => {
  return (
    <Link
      className="app__filled_btn min-w-[10rem]"
      href="https://wa.me/919001395701"
      target="_blank"
      rel="noopener noreferrer"
    >
      Let&apos;s Talk
    </Link>
  );
};

export default TalkButton;
