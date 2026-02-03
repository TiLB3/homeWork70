import {useAppDispatch, useAppSelector} from "../../app/store/hooks/hooks.ts";
import {
  deleteContactById, fetchAllContacts,
  getContacts,
  getIsShowModal, getSelectedContact, selectContact,
} from "../../app/Features/contactSlice.ts";
import {Box, Button, Grid, Modal, Typography} from "@mui/material";
import ContactCard from "./ContactCad/ContactCard.tsx";
import CloseIcon from "@mui/icons-material/Close";
import {NavLink} from "react-router-dom";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const ContactCards = () => {
  const contacts = useAppSelector(getContacts);
  const selectedContact = useAppSelector(getSelectedContact);
  const isShow = useAppSelector(getIsShowModal);
  const dispatch = useAppDispatch();


  const handleClose = () => dispatch(selectContact(null));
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
          id={contact.id}
        />
      ))}

      <Modal open={isShow} onClose={handleClose}>
        <Box sx={style}>
          {selectedContact && (
            <>
              <Box sx={{ textAlign: 'right' }}>
                <Button onClick={handleClose}><CloseIcon /></Button>
              </Box>
              <Box sx={{ display: "flex", gap: 3, mt: 2 }}>
                <img src={selectedContact.photo} alt={selectedContact.name} style={{ width: 150, borderRadius: 8 }} />
                <Box>
                  <Typography variant="h4">{selectedContact.name}</Typography>
                  <Typography component="a" href={`tel:${selectedContact.phone}`} sx={{ display: 'block', mt: 2 }}>
                    {selectedContact.phone}
                  </Typography>
                  <Typography component="a" href={`mailto:${selectedContact.email}`} sx={{ display: 'block' }}>
                    {selectedContact.email}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={async () => {
                    await dispatch(deleteContactById(selectedContact.id));
                    await dispatch(fetchAllContacts());
                    handleClose();
                  }}
                >
                  Delete
                </Button>
                <Button
                  variant="contained"
                  component={NavLink}
                  to={`/contact/edit/${selectedContact.id}`}
                  onClick={handleClose}
                >
                  Edit
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>
    </Grid>

  );
};

export default ContactCards;