import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";
import { ListIcon, ListItem, UnorderedList } from "@chakra-ui/react";
import { OutterLink } from "../Header/Header";

const STYLES = {
  contactList: {
    listStyleType: "none",
    marginLeft: 0,
    marginTop: "12px",
  },
  outterLink: {
    height: "unset",
    "&:not(:first-of-type)": {
      marginTop: "6px",
    },
    a: {
      width: "max-content",
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      svg: {
        marginTop: "5px",
        path: {
          fill: "main.armyGreen",
        },
      },
    },
  },
};

const ContactDetails = () => {
  return (
    <UnorderedList sx={STYLES.contactList}>
      <ListItem sx={STYLES.outterLink}>
        <ListIcon as={EmailIcon} color="main.armyGreen" /> bvsq18@gmail.com
      </ListItem>
      <ListItem sx={STYLES.outterLink}>
        <ListIcon as={PhoneIcon} color="main.armyGreen" /> +38976453345
      </ListItem>
      <ListItem sx={STYLES.outterLink}>
        <OutterLink
          name="youtube"
          link="https://www.youtube.com/@BlackVipers"
          text="@BlackVipers"
        />
      </ListItem>
      <ListItem sx={STYLES.outterLink}>
        <OutterLink
          name="instagram"
          link="https://www.instagram.com/blackviperssquad/"
          text="@blackviperssquad"
        />
      </ListItem>
    </UnorderedList>
  );
};

export default ContactDetails;
