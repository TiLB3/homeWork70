import ContactForm from "../../components/ContactForm/ContactForm.tsx";
import {Container, Typography} from "@mui/material";

const AddContact = () => {
  return (
    <Container>
      <Typography
        variant="h3"
        color="textSecondary"
        sx={{textAlign: "center",mb: 5}}
      >Add new contacts</Typography>
      <ContactForm />
    </Container>
  );
};

export default AddContact;