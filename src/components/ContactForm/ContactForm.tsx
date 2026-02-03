import {useNavigate} from "react-router-dom";
import {type ChangeEvent, type FormEvent, useState} from "react";
import type {IContactMutation} from "../../types";
import {useAppDispatch, useAppSelector} from "../../app/store/hooks/hooks.ts";
import {
  addContact,
  editContact,
  getLoadingAdd, selectContact,
} from "../../app/Features/contactSlice.ts";
import {toast} from "react-toastify";
import SaveIcon from '@mui/icons-material/Save';
import {
  Button,
  Card,
  CardActionArea,
  CardMedia,
  Grid,
  TextField
} from "@mui/material";

interface Props {
  isEdit?: boolean;
  defaultValues?: IContactMutation;
  id?: string;
}

const ContactForm: React.FC<Props> = ({
                                        isEdit,
                                        defaultValues = {
                                          name: '',
                                          phone: "",
                                          email: '',
                                          photo: ""
                                        },
                                        id,
                                      }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState<IContactMutation>({...defaultValues});
  const loading = useAppSelector(getLoadingAdd);
  const dispatch = useAppDispatch();

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.name.trim().length === 0 || form.email.trim().length === 0) {
      toast.error("The form is empty!!!");
      return;
    }

    if (isEdit && id) {
      await dispatch(editContact({id, editedContact: form}));
    } else {
      await dispatch(addContact(form));
    }
    await dispatch(selectContact(null));
    setForm({name: '', phone: "", email: '', photo: ""});
    navigate('/');
  }

  const onChangeField = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => {
    const {name, value} = e.target;

    setForm({...form, [name]: value});
  }

  return (
    <form onSubmit={onSubmit}>
      <Grid
        container
        spacing={2}
        sx={{flexDirection: 'column', alignItems: 'center'}}
      >
        <Grid size={8}>
          <TextField
            fullWidth
            id="outlined-basic"
            label="Enter name"
            variant="outlined"
            name="name"
            value={form.name}
            onChange={onChangeField}
          />
        </Grid>
        <Grid size={8}>
          <TextField
            fullWidth
            type="tel"
            id="outlined-basic"
            label="Enter phone"
            variant="outlined"
            name="phone"
            value={form.phone}
            onChange={onChangeField}
          />
        </Grid>
        <Grid size={8}>
          <TextField
            fullWidth
            type="tel"
            id="outlined-basic"
            label="Enter email"
            variant="outlined"
            name="email"
            value={form.email}
            onChange={onChangeField}
          />
        </Grid>
        <Grid size={8}>
          <TextField
            fullWidth
            type="tel"
            id="outlined-basic"
            label="Enter photo"
            variant="outlined"
            name="photo"
            value={form.photo}
            onChange={onChangeField}
            required
          />
        </Grid>
        <Grid size={8}>
          <Card sx={{maxWidth: 345}}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="160"
                image={form.photo.trim().length === 0
                  ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ3tZfSplP0w6l3lkvCQ57yGpALJ7hNm-zJg&s"
                  : form.photo}
                alt={form.photo}
              />
            </CardActionArea>
          </Card>
        </Grid>

        <Grid size={8}>
          <Button
            loading={loading}
            variant="outlined"
            loadingPosition="end"
            startIcon={<SaveIcon />}
            type="submit"
          >
            {isEdit ? 'Edit Contact' : 'Add Contact'}
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default ContactForm;