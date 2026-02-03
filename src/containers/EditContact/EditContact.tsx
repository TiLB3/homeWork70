import {useParams} from "react-router-dom";
import {Container, Typography} from "@mui/material";
import ContactForm from "../../components/ContactForm/ContactForm.tsx";
import {useAppDispatch, useAppSelector} from "../../app/store/hooks/hooks.ts";
import {
  getContactById,
  getContactDetail, getLoadingEdit
} from "../../app/Features/contactSlice.ts";
import {useEffect} from "react";
import Spinner from "../../components/UI/Spinner/Spinner.tsx";

const EditContact = () => {
  const {id} = useParams<string>();
  const dispatch = useAppDispatch();
  const contact = useAppSelector(getContactDetail);
  const loadingEdit = useAppSelector(getLoadingEdit);

  useEffect(() => {
    if (id) {
      dispatch(getContactById(id))
    }
  }, [dispatch, id])

  return (
    <>
      {
        loadingEdit
          ?
          <Spinner isLoading={loadingEdit} />
          :
          <Container>
            <Typography
              variant="h3"
              color="textSecondary"
              sx={{textAlign: "center", mb: 5}}
            >Edit contact</Typography>
            {contact &&

              <ContactForm
                isEdit={true}
                defaultValues={contact}
                id={id}
              />
            }
          </Container>
      }
    </>
  )
    ;
};

export default EditContact;