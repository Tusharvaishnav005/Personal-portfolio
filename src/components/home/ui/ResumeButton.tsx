import Link from "next/link";

const ResumeButton = () => {
  return (
    <Link
      className="app__outlined_btn min-w-[10rem]"
      href="https://drive.google.com/file/d/13Hxixc9GjnJb_5xMfAzM0D0Ilr5S9-Zf/view?usp=sharing"
      target="_blank"
    >
      View Resume
    </Link>
  );
};

export default ResumeButton;
