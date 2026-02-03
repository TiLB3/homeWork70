import {useAppSelector} from "../../app/store/hooks/hooks.ts";
import {getContacts} from "../../app/Features/contactSlice.ts";
import {Grid} from "@mui/material";
import ContactCard from "./ContactCad/ContactCard.tsx";


const ContactCards = () => {
  const contacts = useAppSelector(getContacts);

  return (
    <Grid
      container
      spacing={2}
      sx={{flexDirection: 'column', mt: 4, gap: 4}}
    >
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          name={contact.name}
          photo={contact.photo}
          email={contact.email}
          phone={contact.phone}
        />
      ))}
    </Grid>

  );
};

export default ContactCards;