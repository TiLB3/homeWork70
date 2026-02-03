import {Container} from "@mui/material";
import ContactCards from "../../components/ContactCards/ContactCards.tsx";
import {useEffect} from "react";
import {useAppDispatch} from "../../app/store/hooks/hooks.ts";
import {fetchAllContacts} from "../../app/Features/contactSlice.ts";

const Home = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchAllContacts());
  }, [dispatch]);

  return (
    <Container>
      <ContactCards />
    </Container>
  );
};

export default Home;