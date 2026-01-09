import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import Column from "@/components/core/Column";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import Row from "@/components/core/Row";

const Footer = () => {
  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] py-8 border-t border-[var(--textColor10)]"
    >
      <ConstrainedBox classNames="px-4">
        <Column classNames="w-full items-center justify-center gap-4">
          <Row classNames="items-center justify-center gap-2 text-sm/normal md:text-base/normal text-[var(--textColorLight)]">
            <FontAwesomeIcon icon={faPhone} className="text-[var(--primaryColor)]" />
            <a
              href="tel:+919001395701"
              className="hover:text-[var(--primaryColor)] transition-colors duration-300"
            >
              +91 9001395701
            </a>
          </Row>
          <p className="text-xs/normal md:text-sm/normal text-[var(--textColorLight)] text-center">
            Copyright (c) 2026 Tushar Vaishnav
          </p>
        </Column>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default Footer;

