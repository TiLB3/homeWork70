import {Container} from "@mui/material";
import ContactCards from "../../components/ContactCards/ContactCards.tsx";
import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "../../app/store/hooks/hooks.ts";
import {
  fetchAllContacts,
  getLoadingContacts
} from "../../app/Features/contactSlice.ts";
import Spinner from "../../components/UI/Spinner/Spinner.tsx";

const Home = () => {
  const dispatch = useAppDispatch();
  const loadingAllContacts = useAppSelector(getLoadingContacts);

  useEffect(() => {
    dispatch(fetchAllContacts());
  }, [dispatch]);

  return (
    <Container>
      {loadingAllContacts ?
        <Spinner isLoading={loadingAllContacts} />
        :
        <ContactCards />
      }

    </Container>
  );
};

export default Home;